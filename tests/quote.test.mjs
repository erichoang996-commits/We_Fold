import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calculate } from '../pricing.mjs'
import { publish } from '../tools/finance.mjs'
// Synthetic inputs, for arithmetic tests only. No production configuration.
const now = Date.parse('2024-01-01T01:00:00Z')
const fx = { myrPerUsd: 2, checkedAt: '2024-01-01T00:00:00Z', validHours: 2 }
const settings = {
  fx,
  margin: 0.2,
  offers: { web: { usd: 8.12, costUsd: 2, costMyr: 4 }, seo: { usd: 3, costUsd: 1 } },
}
const { output, report } = publish(settings, now)
test('unset data remains unknown, never a free service', () => {
  const q = calculate({ web: 1 }, publish({}).output)
  assert.equal(q.groups[0].usd, null)
  assert.equal(q.groups[0].myr, null)
})
test('zero quantity is not invoiced', () => assert.deepEqual(calculate({ seo: 0 }, output).lines, []))
test('per-project and monthly totals in cents', () => {
  const q = calculate({ web: 3, seo: 2 }, output)
  assert.deepEqual(q.groups, [
    { count: 1, usd: 2436, myr: 4872 },
    { count: 1, usd: 600, myr: 1200 },
  ])
})
test('unknown line suppresses a misleading subtotal', () => {
  const q = calculate({ web: 3, brand: 2, seo: 1 }, output)
  assert.equal(q.groups[0].usd, null)
  assert.equal(q.groups[1].usd, 300)
})
test('quantity bounds', () => {
  for (const n of [1.5, 100]) assert.throws(() => calculate({ web: n }, output))
  assert.equal(calculate({ web: 99 }, output).lines[0].total, 80388)
})
test('reject expired and invalid currency data', () => {
  assert.equal(publish({ fx }, now + 3600000).output.fx, null)
  assert.throws(() => publish(settings, now + 3600000))
  assert.throws(() => publish({ fx: { ...fx, myrPerUsd: 0 } }, now))
  assert.throws(() => publish({ fx }, now - 7200000))
})
test('costs never copied to public config', () => {
  assert.deepEqual(Object.keys(output), ['whatsapp', 'prices', 'fx'])
  assert.equal(report.web.cost, 4)
  assert.equal(report.web.floor, 5)
})
test('block insufficient margin without changing prices', () => {
  assert.throws(() => publish({ ...settings, margin: 0.9 }, now), /below margin/)
  assert.equal(settings.offers.web.usd, 8.12)
})
test('reject invalid recipient or precision', () => {
  assert.throws(() => publish({ whatsapp: 'bad phone' }))
  assert.throws(() => publish({ margin: 0.2, offers: { web: { usd: 1.111, costUsd: 0 } } }))
})
