// data.gov.my / exchangerates_daily_1200: a wide table of MYR per 1 foreign unit.
// Never apply the 100-unit convention from other BNM feeds to a bare code here.
import { appendFileSync, readFileSync, writeFileSync, renameSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { currencies, scaled, decimalString, rateScale } from '../pricing.mjs'
export const api =
  'https://api.data.gov.my/data-catalogue?id=exchangerates_daily_1200&sort=-date&limit=30'
export const csv = 'https://storage.data.gov.my/finsector/exr/daily_1200.csv'
const cache = process.env.KITAFOLD_RATE_CACHE || '.cache/bnm.json'
export const klDate = (now) =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kuala_Lumpur' }).format(now)
const isoDate = (day) =>
  /^\d{4}-\d\d-\d\d$/.test(day) && new Date(day + 'T00:00:00Z').toISOString().slice(0, 10) === day
function rate(value, units = 1) {
  const n = scaled(value)
  if (n <= 0n || ![1, 100].includes(units) || n % BigInt(units) !== 0n)
    throw Error('Invalid rate or unit')
  return decimalString(n / BigInt(units))
}
export function validateSnapshot(snapshot, now = Date.now()) {
  const { date, rates, source, checkedAt } = snapshot
  if (
    Object.keys(snapshot).some((k) => !['date', 'source', 'checkedAt', 'rates', 'stale'].includes(k)) ||
    (snapshot.stale != null && typeof snapshot.stale !== 'boolean') ||
    !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d{3})?Z$/.test(checkedAt)
  )
    throw Error('Unexpected snapshot fields')
  if (
    !['api', 'csv'].includes(source) ||
    !isoDate(date) ||
    !Number.isFinite(Date.parse(checkedAt)) ||
    Date.parse(checkedAt) > now ||
    date > klDate(Date.parse(checkedAt)) ||
    Date.parse(date + 'T12:00:00+08:00') > Date.parse(checkedAt)
  )
    throw Error('Invalid market date or source')
  if (!rates?.USD || rates.MYR !== '1') throw Error('Missing USD/MYR')
  // Wide unit sanity gates reject a changed feed convention rather than guessing a multiplier.
  for (const [code, value] of Object.entries(rates)) {
    if (!Object.hasOwn(currencies, code) || typeof value !== 'string' || rate(value) !== value)
      throw Error('Invalid ' + code)
    const n = scaled(value)
    if (n >= 100n * rateScale || n < rateScale / 1000000n) throw Error('Out of range ' + code)
    if (
      (['VND', 'IDR'].includes(code) && n >= rateScale / 100n) ||
      (['KHR', 'KRW', 'MMK', 'JPY', 'PHP', 'INR', 'TWD', 'THB'].includes(code) && n >= rateScale) ||
      (code === 'USD' && (n < rateScale || n >= rateScale * 20n))
    )
      throw Error('Ambiguous unit ' + code)
  }
  return snapshot
}
function unpack(row) {
  const rates = { MYR: '1' }
  for (const [key, value] of Object.entries(row)) {
    const match = /^(100[_ ]?)?([a-z]{3})(?:[_ ](?:PER[_ ]?)?100)?$/i.exec(key)
    if (!match) continue
    const code = match[2].toUpperCase()
    if (!Object.hasOwn(currencies, code) || value == null || value === '') continue
    if (rates[code]) throw Error('Duplicate currency ' + code)
    const units = key.includes('100') ? 100 : (row.units?.[code] ?? 1)
    rates[code] = rate(value, units)
  }
  return rates
}
// This feed has no free text: date, rate type and scalar numeric cells only.
export function parseCSV(text) {
  const [header, ...lines] = text
    .trim()
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
  const cells = (s) => s.split(',').map((v) => v.trim().replace(/^"(.*)"$/, '$1'))
  const keys = cells(header)
  if (!keys.includes('date') || !keys.includes('rate_type') || new Set(keys).size !== keys.length)
    throw Error('Unexpected CSV header')
  const rows = []
  for (const line of lines) {
    if (!line.includes('middle')) continue
    const fields = cells(line)
    if (fields.length !== keys.length) throw Error('Invalid CSV row')
    rows.push(Object.fromEntries(keys.map((key, i) => [key, fields[i]])))
  }
  return rows
}
export function selectMarket(rows, source, now = Date.now(), previous = null) {
  if (!Array.isArray(rows)) throw Error('Invalid rows')
  const records = rows
    .filter((r) => r?.rate_type === 'middle')
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
  const row = records[0]
  if (!row || records[1]?.date === row.date) throw Error('Missing or duplicate middle')
  const next = validateSnapshot(
    { source, date: row.date, checkedAt: new Date(now).toISOString(), rates: unpack(row) },
    now,
  )
  if (previous) {
    if (next.date < previous.date) throw Error('Rate regression')
    for (const [code, old] of Object.entries(previous.rates)) {
      const value = next.rates[code]
      if (
        !value &&
        (next.date === previous.date || !Object.keys(row).some((k) => k.toUpperCase() === code))
      )
        throw Error('Incomplete response')
      if (value && (scaled(value) > scaled(old) * 10n || scaled(value) * 10n < scaled(old)))
        throw Error('Unexpected unit change ' + code)
    }
    if (Object.keys(next.rates).length < Object.keys(previous.rates).length / 2)
      throw Error('Truncated row')
  }
  return next
}
export function readCache(file = cache, now = Date.now()) {
  try {
    return validateSnapshot(JSON.parse(readFileSync(file, 'utf8')), now)
  } catch {
    return null
  }
}
const inflight = new Map()
export async function updateRates({
  file = cache,
  now = Date.now(),
  request = fetch,
  retries = 2,
  wait = (ms) => new Promise((done) => setTimeout(done, ms)),
} = {}) {
  if (inflight.has(file)) return inflight.get(file)
  const run = async () => {
    const old = readCache(file, now)
    if (
      old &&
      !old.stale &&
      (old.date === klDate(now) || now - Date.parse(old.checkedAt) < 15 * 60 * 1000)
    )
      return old
    const save = (record) => {
      mkdirSync(dirname(file), { recursive: true })
      const tmp = file + '.' + process.pid + '.tmp'
      writeFileSync(tmp, JSON.stringify(record))
      renameSync(tmp, file)
      return record
    }
    for (let i = 0; i <= retries; i++) {
      for (const [source, url] of [
        ['api', api],
        ['csv', csv],
      ]) {
        try {
          const res = await request(url, { signal: AbortSignal.timeout(20000), redirect: 'error' })
          if (!res.ok) throw Error('HTTP ' + res.status)
          const rows = source === 'api' ? await res.json() : parseCSV(await res.text())
          const next = selectMarket(rows, source, now, old)
          // Reject USD-only error rows in a normally multi-currency table.
          if (Object.keys(next.rates).length < 12) throw Error('Incomplete rate table')
          return save(next)
        } catch (err) {
          console.warn('BNM ' + source + ': ' + err.message)
        }
      }
      if (i < retries) await wait(2000 * 3 ** i)
    }
    return old ? save({ ...old, stale: true }) : null
  }
  const job = run()
  inflight.set(file, job)
  try {
    return await job
  } finally {
    inflight.delete(file)
  }
}
if (process.argv[1] === import.meta.filename) {
  const previous = readCache()
  const market = await updateRates()
  if (process.env.GITHUB_OUTPUT) {
    const unchanged = market && previous && JSON.stringify(previous) === JSON.stringify(market)
    const skip = !!unchanged && process.env.GITHUB_EVENT_NAME === 'schedule' && !market.stale
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      'skip=' + skip + '\ncache=' + Boolean(market && !unchanged) + '\n',
    )
  }
  if (!market || market.stale)
    console.warn('::warning::No fresh BNM response. Using last validated snapshot or inquiry only.')
  console.log(
    market
      ? market.date + ' · ' + market.source + ' · ' + Object.keys(market.rates).length + ' currencies'
      : 'No market snapshot',
  )
}
