import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { sampleMarket } from './example.mjs'
import {
  api,
  csv,
  klDate,
  parseCSV,
  selectMarket,
  readCache,
  validateSnapshot,
  updateRates,
} from '../tools/rates.mjs'

const now = Date.parse('2024-01-02T05:10:00Z')
const { MYR, ...foreign } = sampleMarket.rates
const row = { date: '2024-01-02', rate_type: 'middle', ...foreign }
const fixture = (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'kita-rates-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  return { file: join(dir, 'bnm.json'), now, retries: 0, request: async () => Response.json([row]) }
}
test('KL clock and official wide rows use a single latest middle record', () => {
  assert.equal(klDate(Date.parse('2024-01-01T16:01:00Z')), '2024-01-02')
  const data = [
    { ...row, date: '2023-12-28', VND: 0.00019 },
    { ...row, rate_type: 'buying', USD: 5 },
    row,
    { ...row, rate_type: 'selling', USD: 6 },
  ]
  assert.deepEqual(selectMarket(data, 'api', now), sampleMarket)
  assert.throws(() => selectMarket([row, row], 'api', now))
  assert.throws(() => selectMarket([{ ...row, rate_type: 'buying' }], 'api', now))
})
test('per-unit VND untouched, explicit per 100 divided once, missing data omitted', () => {
  const rows = parseCSV(
    '\uFEFFdate,rate_type,usd,100_VND,JPY_100,thb\r\n2024-01-02,"middle",4.1725,0.0160,2.800,',
  )
  const { rates } = selectMarket(rows, 'csv', now)
  assert.deepEqual(rates, { MYR: '1', USD: '4.1725', VND: '0.00016', JPY: '0.028' })
  assert.equal(
    selectMarket([{ ...row, VND: '0.0160', units: { VND: 100 } }], 'api', now).rates.VND,
    rates.VND,
  )
  assert.equal(selectMarket([row], 'api', now).rates.VND, rates.VND)
  assert.throws(() => selectMarket([{ ...row, VND: '0.0160' }], 'api', now))
  assert.throws(() => selectMarket([{ ...row, JPY: '2.80' }], 'api', now))
})
test('reject bad dates, invalid units, duplicate rates, nonpositive and contaminated cache', () => {
  for (const override of [
    { date: '2024-01-03' },
    { date: 'not-a-date' },
    { USD: 0 },
    { VND: -1 },
    { USD: 'NaN' },
    { USD: 999 },
    { USD: null },
    { usd: 4 },
    { units: { JPY: 7 } },
  ])
    assert.throws(() => selectMarket([{ ...row, ...override }], 'api', now))
  assert.throws(() => validateSnapshot({ ...sampleMarket, source: 'other' }, now))
  assert.throws(() => validateSnapshot({ ...sampleMarket, checkedAt: '2024-01-02T02:00:00Z' }, now))
  assert.throws(() => validateSnapshot({ ...sampleMarket, unexpected: 'cost' }, now))
})
test('deduplicate concurrent and same-day fetches, update next day', async (t) => {
  const opts = fixture(t)
  let calls = 0
  opts.request = async (url) => {
    assert.equal(url, api)
    calls++
    return Response.json([row])
  }
  await Promise.all([updateRates(opts), updateRates(opts)])
  await updateRates({ ...opts, now: now + 3600000 })
  assert.equal(calls, 1)
  const next = await updateRates({
    ...opts,
    now: now + 86400000,
    request: async () => Response.json([{ ...row, date: '2024-01-03', USD: 4.22 }]),
  })
  assert.equal(next.rates.USD, '4.22')
  assert.equal(readCache(opts.file, now + 86400000).date, '2024-01-03')
})
test('failed API to CSV, recover on retry, and no data at all', async (t) => {
  const opts = fixture(t)
  const calls = []
  const request = async (url) => {
    calls.push(url)
    if (calls.length < 4) return new Response(null, { status: 503 })
    return new Response(Object.keys(row).join(',') + '\n' + Object.values(row).join(','))
  }
  assert.equal(await updateRates({ ...opts, request }), null)
  assert.equal(readCache(opts.file, now), null)
  calls.length = 0
  const result = await updateRates({ ...opts, retries: 1, wait: async () => {}, request })
  assert.deepEqual(calls, [api, csv, api, csv])
  assert.deepEqual(result, { ...sampleMarket, source: 'csv' })
})
test('failed updates keep last verified snapshot, weekends keep trading date, no mixed dates', async (t) => {
  const opts = fixture(t)
  await updateRates(opts)
  const weekend = now + 4 * 86400000
  const closed = await updateRates({ ...opts, now: weekend })
  assert.equal(closed.date, row.date)
  assert.equal(klDate(weekend), '2024-01-06')
  const monday = weekend + 2 * 86400000
  for (const bad of [
    { ...row, date: '2023-01-02' },
    { ...row, USD: 0 },
    { ...row, VND: null },
    { ...row, THB: 0.0012 },
    { date: '2024-01-08', rate_type: 'middle', USD: 4 },
  ]) {
    const result = await updateRates({ ...opts, now: monday, request: async () => Response.json([bad]) })
    assert.deepEqual(result, { ...closed, stale: true })
    assert.deepEqual(readCache(opts.file, monday), result)
  }
  const recovered = await updateRates({
    ...opts,
    now: monday,
    request: async () => Response.json([{ ...row, date: '2024-01-08', VND: null }]),
  })
  assert.equal(recovered.date, '2024-01-08')
  assert.ok(!('VND' in recovered.rates))
  assert.ok(!recovered.stale)
})
