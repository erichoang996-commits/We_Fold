import { test } from 'node:test'
import assert from 'node:assert/strict'
import { storefront } from '../tools/finance.mjs'
import { sampleMarket } from './example.mjs'
import { services, calculate, unitQuote, carePlans } from '../pricing.mjs'
import { businessContact } from '../src/contact.mjs'
import { deliverInquiry, inquiryProvider, inquiryFields, contactType } from '../src/inquiry.mjs'

const config = storefront({}, sampleMarket).output
const { groups, lines } = calculate({ business: 1, pages: 1, seo: 1 }, config)
const example = {
  customer: 'Test',
  reply: 'test@example.com',
  siteType: 'business',
  language: 'zh-Hans',
  id: 'KF-TEST',
  text: 'Website\nUS$516.14\nSEO US$108.00',
  items: lines,
  groups,
  code: 'MYR',
  market: sampleMarket,
  taxBps: 800,
}
const url = businessContact.inquiry
test('approved gross USD rates cover every quote item and already include tax', () => {
  const gross = {
    web: 38800,
    landing: 6212,
    personal: 8283,
    portfolio: 10354,
    business: 38800,
    corporate: 14495,
    catalog: 16566,
    shop: 18636,
    industry: 20707,
    pages: 12814,
    simplePage: 4900,
    languages: 2900,
    scheduling: 9900,
    audit: 6900,
    localProfile: 6900,
    tracking: 7900,
    localeSeo: 8900,
    productBatch: 5900,
    standardCare: 5900,
    shopCare: 12900,
    features: 26919,
    seo: 10800,
    maintenance: 2397,
    motionSite: 40190,
    interactiveSite: 68762,
    premiumSite: 116381,
    immersiveSite: 211619,
    textReveal: 2095,
    buttonMotion: 2095,
    imageReveal: 3048,
    customCursor: 4476,
    smoothScroll: 4476,
    parallax: 6857,
    pageTransition: 9238,
    projectGallery: 11619,
    brandIntro: 16381,
    logoMotion: 9238,
    soundEffects: 4476,
    scrollTimeline: 16381,
    productViewer: 30667,
    motionCare: 3548,
    interactiveCare: 7119,
    premiumCare: 11881,
    immersiveCare: 21405,
    cmsSite: 56857,
    memberSite: 92571,
    bookingSystem: 116381,
    storeSystem: 140190,
    crmSystem: 164000,
    saasPlatform: 235429,
    supportSetup: 9900,
    supportSystem: 92571,
  }
  assert.deepEqual(config.prices, gross)
  for (const k of services) {
    const row = unitQuote(k, config)
    assert.equal(row.usd, gross[k])
    assert.equal(row.subtotal, Math.round(gross[k] / 1.08))
    assert.equal(row.tax, gross[k] - row.subtotal)
  }
  assert.deepEqual(
    [groups[0].subtotal, groups[0].tax, groups[0].usd, groups[0].deposit, groups[0].balance],
    [47791, 3823, 51614, 25807, 25807],
  )
  assert.deepEqual([groups[1].usd, groups[1].deposit], [10800, null])
  const all = calculate(
    Object.fromEntries(services.map((k) => [k, carePlans.includes(k) && k !== 'maintenance' ? 0 : 3])),
    config,
  )
  for (const g of all.groups) {
    const lines = all.lines.filter((l) => l.monthly === g.recurring)
    assert.equal(g.subtotal, Math.round(g.usd / 1.08))
    assert.equal(
      g.usd,
      lines.reduce((n, l) => n + l.total, 0),
    )
    assert.equal(
      g.subtotal,
      lines.reduce((n, l) => n + l.net, 0),
    )
  }
  assert.deepEqual(storefront({}, null).output.prices, {})
  assert.throws(
    () => storefront({ margin: 0, offers: { business: { usd: 10, costUsd: 1 } } }, sampleMarket),
    /differ/,
  )
})
test('business contacts and approved public endpoints', () => {
  assert.equal(businessContact.whatsapp, '601128347635')
  assert.equal(inquiryProvider(url), 'FormSubmit')
  assert.equal(inquiryProvider('https://formspree.io/f/abc123'), 'Formspree')
  for (const endpoint of [
    'http://formsubmit.co/ajax/test@example.com',
    'https://formsubmit.co.evil.org/ajax/test@example.com',
    url + '?key=secret',
    url + '#test',
    url + '/',
  ])
    assert.throws(() => inquiryProvider(endpoint))
  assert.equal(contactType('a@b.co'), 'email')
  assert.equal(contactType('+60 11-2834 7635'), 'phone')
  for (const s of ['123', 'a@b', 'abc\n@x.com', '+123xxx4567']) assert.equal(contactType(s), '')
})
test('an explicit submission includes contact, estimate, monthly charges, and the quote reference', async () => {
  let sent
  await deliverInquiry(url, example, async (endpoint, opts) => {
    assert.equal(endpoint, url)
    sent = JSON.parse(opts.body)
    assert.equal(opts.credentials, 'omit')
    return Response.json({ success: 'true', message: 'The form was submitted successfully.' })
  })
  assert.equal(sent.email, example.reply)
  assert.equal(sent.Reference, example.id)
  assert.equal(sent['One-time estimate'], 'USD 516.14')
  assert.equal(sent['Monthly estimate'], 'USD 108.00')
  assert.equal(sent['Customer estimate and brief'], example.text)
  assert.equal(inquiryFields({ ...example, reply: '+601112345678' }).phone, '+601112345678')
})
test('wait for a slow acknowledgement without resending or counting a timeout as success', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  let requests = 0
  const delayed = (delay) => (_, { signal }) => new Promise((resolve, reject) => {
    requests++
    signal.addEventListener('abort', () => reject(signal.reason), { once: true })
    setTimeout(() => resolve(Response.json({ success: 'true' })), delay)
  })
  const late = deliverInquiry(url, example, delayed(25_000))
  t.mock.timers.tick(25_000)
  await late
  assert.equal(requests, 1)
  const timedOut = deliverInquiry(url, example, delayed(90_000))
  t.mock.timers.tick(60_000)
  await assert.rejects(timedOut, { name: 'AbortError' })
  assert.equal(requests, 2)
})
test('reject unsent, malformed, inactive and unconfirmed responses', async () => {
  for (const response of [
    new Response(null, { status: 403 }),
    new Response('ok'),
    Response.json({ success: 'false' }),
    Response.json({ success: 'true', message: 'Activate Form' }),
  ]) {
    await assert.rejects(deliverInquiry(url, example, async () => response))
  }
  for (const bad of [{ demo: true }, { reply: 'bad' }, { items: [] }]) {
    let attempted = false
    await assert.rejects(
      deliverInquiry(url, { ...example, ...bad }, async () => {
        attempted = true
      }),
    )
    assert.equal(attempted, false)
  }
})

test('language editions, maintenance options, tax and on-request fallback', () => {
  for (const [pages, price] of [
    2900,
    4150,
    5400,
    6650,
    7900,
    9100,
    10300,
    11500,
    12700,
    13900,
    null,
  ].entries()) {
    assert.equal(unitQuote('languages', config, pages + 1).usd, price)
  }
  for (const n of [-1, 0, 1.5, 12, Infinity]) assert.throws(() => unitQuote('languages', config, n))
  const {
    groups: [once, monthly],
    lines,
  } = calculate({ business: 1, languages: 1, standardCare: 1, seo: 1 }, config, 5)
  assert.deepEqual(
    [once.usd, once.subtotal, once.tax, once.deposit, once.balance],
    [46700, 43241, 3459, 23350, 23350],
  )
  assert.deepEqual([monthly.usd, monthly.deposit], [16700, null])
  assert.equal(lines.find((l) => l.key === 'languages').languagePages, 5)
  assert.equal(calculate({ business: 1, languages: 2 }, config, 5).groups[0].usd, 54600)
  assert.equal(calculate({ landing: 1, languages: 1 }, config).groups[0].usd, 9112)
  assert.equal(calculate({ business: 1, simplePage: 1 }, config).groups[0].usd, 43700)
  assert.throws(() => calculate({ maintenance: 1, shopCare: 1 }, config))
  const out = calculate({ languages: 1, shopCare: 1 }, config, 11).groups
  assert.equal(out[0].deposit, null)
  assert.equal(out[0].usd, null)
  assert.equal(out[1].usd, 12900)
  assert.equal(unitQuote('languages', storefront({}, null).output, 5).usd, null)
})
