import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  calculate,
  convert,
  currencies,
  currencyDigits,
  detectCurrency,
  formatMoney,
  unitQuote,
  services,
  coreServices,
} from '../pricing.mjs'
import { publish } from '../tools/finance.mjs'
import { example, sampleMarket as market } from './example.mjs'
const config = example()
const settings = {
  margin: 0.2,
  offers: { web: { usd: 8.12, costUsd: 2, costMyr: 4 }, seo: { usd: 3, costUsd: 1 } },
}
test('public scope is websites and SEO only, including links and saved selections', () => {
  assert.deepEqual(coreServices, ['web', 'seo'])
  for (const id of ['brand', 'app', 'creative', 'film', 'retainer', 'care', 'graphic', 'ai', 'saas']) {
    assert.ok(!services.includes(id))
    assert.deepEqual(calculate({ [id]: 1 }, config).lines, [])
    assert.equal(publish({ offers: { [id]: {} } }, market).output.prices[id], undefined)
  }
})
test('no verified market, unset prices and partial selections always request a quote', () => {
  assert.equal(unitQuote('web', publish(settings).output).usd, null)
  const result = calculate({ web: 1, business: 2, seo: 1 }, publish(settings, market).output)
  assert.equal(result.groups[0].usd, null)
  assert.equal(result.groups[0].deposit, null)
  assert.equal(result.groups[1].usd, 300)
})
test('quantities and finite precision', () => {
  assert.deepEqual(calculate({ web: 0 }, config).lines, [])
  for (const n of [-1, 1.5, 100]) assert.throws(() => calculate({ web: n }, config))
  assert.equal(calculate({ web: 99 }, config).lines[0].total, 35926 * 99)
  assert.throws(() => publish({ whatsapp: 'invalid' }))
  assert.throws(() => publish({ margin: 0.2, offers: { web: { usd: '12.345', costUsd: 1 } } }, market))
  assert.throws(() => publish({ taxPercent: '-1' }))
})
test('MYR base to USD cents, then single tax and local estimates', () => {
  const { subtotal, tax, usd, deposit, balance } = unitQuote('business', config)
  assert.deepEqual([subtotal, tax, usd, deposit, balance], [35926, 2874, 38800, 19400, 19400])
  assert.equal(formatMoney(convert(usd, 'MYR', market), 'MYR', 'en'), 'RM1,618.93')
  assert.equal(formatMoney(convert(usd, 'VND', market), 'VND', 'en'), '10,118,313 ₫')
  assert.equal(formatMoney(convert(usd, 'SGD', market), 'SGD', 'en'), 'S$503.87')
  assert.equal(unitQuote('web', config).from, true)
})
test('subtotal, 8% tax, 50% deposit and recurring including-tax offer', () => {
  const [a, b] = calculate({ business: 1, pages: 1, seo: 1 }, config).groups
  assert.deepEqual([a.subtotal, a.tax, a.usd, a.deposit, a.balance], [47791, 3823, 51614, 25807, 25807])
  assert.deepEqual([b.subtotal, b.tax, b.usd, b.deposit, b.balance], [10000, 800, 10800, null, null])
  assert.equal(convert(b.usd, 'MYR', market), 45063)
  assert.equal(unitQuote('maintenance', config).tax, 0)
})
test('round once for combined taxable net, fixed gross, exempt lines, odd cents and adjustable tax', () => {
  const mixed = {
    ...config,
    prices: { web: 5, pages: 5, features: 2, landing: 101 },
    taxable: ['web', 'pages', 'features'],
    included: ['features'],
  }
  const a = calculate({ web: 1, pages: 1, features: 1, landing: 1 }, mixed).groups[0]
  assert.deepEqual([a.tax, a.usd, a.deposit, a.balance], [1, 114, 57, 57])
  const odd = unitQuote('landing', mixed)
  assert.equal(odd.deposit, 51)
  assert.equal(odd.balance, 50)
  assert.equal(unitQuote('business', { ...config, taxBps: 500 }).tax, 1796)
})
test('private costs and floor do not reach browsers or silently change approved prices', () => {
  const { output, report } = publish(settings, market)
  assert.equal(output.prices.web, 812)
  assert.equal(report.web.floor, 3.7)
  for (const field of ['cost', 'profit', 'floor', 'margin', 'offers'])
    assert.ok(!JSON.stringify(output).includes(field))
  assert.throws(() => publish({ ...settings, margin: 0.9 }, market), /below margin/)
  assert.equal(settings.offers.web.usd, 8.12)
})
test('all 24 conversions against independently rounded decimal totals', () => {
  const expected = {
    USD: '388',
    MYR: '1618.93',
    SGD: '503.87',
    VND: '10118313',
    THB: '13491.08',
    KHR: '1618930',
    CNY: '2791.26',
    IDR: '6475720',
    PHP: '21585.73',
    BND: '503.87',
    MMK: '809465',
    JPY: '57819',
    KRW: '539643',
    HKD: '3054.58',
    TWD: '12453.31',
    INR: '32378.60',
    AUD: '599.60',
    NZD: '674.55',
    GBP: '305.46',
    CAD: '539.64',
    EUR: '359.76',
    CHF: '344.45',
    AED: '1420.11',
    SAR: '1458.50',
  }
  assert.deepEqual(Object.keys(expected), Object.keys(currencies))
  for (const [code, total] of Object.entries(expected)) {
    const value = convert(38800, code, market)
    assert.equal(value / 10 ** currencyDigits(code), Number(total), code)
    assert.ok(formatMoney(value, code, 'zh-Hans').includes(currencies[code][1]))
    assert.equal(detectCurrency('auto', currencies[code][0], 'en-US', market), code)
  }
})
test('manual > trusted country > explicit region, never infer a country from language', () => {
  for (const [pre, country, browser, want] of [
    ['JPY', 'MY', 'zh-SG', 'JPY'],
    ['USD', 'JP', 'en-GB', 'USD'],
    ['auto', 'SG', 'zh-CN', 'SGD'],
    ['auto', null, 'zh-Hans-MY', 'MYR'],
    ['auto', '', 'en-VN', 'VND'],
    ['auto', '', 'th-TH', 'THB'],
    ['auto', 'KH', 'zh-Hans', 'KHR'],
    ['auto', 'CN', 'zh-HK', 'CNY'],
    ['auto', 'DE', 'fr-FR', 'EUR'],
    ['auto', null, 'zh-Hans', 'USD'],
    ['auto', 'BR', 'en-GB', 'USD'],
    ['auto', null, 'bad_locale', 'USD'],
  ])
    assert.equal(detectCurrency(pre, country, browser, market), want)
  assert.equal(detectCurrency('auto', 'VN', 'en-US', null), 'USD')
  assert.equal(convert(99, 'VND', null), null)
})
