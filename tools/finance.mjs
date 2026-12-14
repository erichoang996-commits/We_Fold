// Only the public USD minor units and rate snapshot cross the build boundary.
import { readFileSync } from 'node:fs'
import {
  services,
  startingPrices,
  inactiveServices,
  cents,
  scaled,
  toUsd,
  rateScale,
  roundRatio,
} from '../pricing.mjs'
import { catalogue } from '../src/contact.mjs'
import { inquiryProvider } from '../src/inquiry.mjs'
import { validateSnapshot, readCache } from './rates.mjs'

export function publish(input = {}, market = null) {
  const { whatsapp = '', taxPercent = 8, margin, offers = {} } = input
  if (typeof whatsapp !== 'string' || (whatsapp !== '' && !/^[1-9]\d{6,14}$/.test(whatsapp)))
    throw Error('Invalid WhatsApp number')
  if (market) validateSnapshot(market)
  const taxBps = Number(scaled(taxPercent, 2))
  if (taxBps > 10000) throw RangeError('Invalid tax')
  const output = { whatsapp, taxBps, prices: {}, taxable: [], included: [], from: [], market }
  if (inquiryProvider(input.inquiry)) output.inquiry = input.inquiry
  const report = {}
  for (const [key, offer] of Object.entries(offers)) {
    if (inactiveServices.includes(key)) continue
    if (!services.includes(key)) throw Error('Unknown service ' + key)
    for (const prop of ['taxable', 'taxIncluded', 'from'])
      if (offer[prop] != null && typeof offer[prop] !== 'boolean')
        throw Error('Expected boolean ' + prop)
    if (offer.taxIncluded && !offer.taxable) throw Error('Tax-inclusive item must be taxable: ' + key)
    if ((offer.myr == null) === (offer.usd == null)) throw Error('Supply exactly one base: ' + key)
    const base = cents(offer.myr ?? offer.usd)
    if (!base) throw RangeError('Missing price ' + key)
    const marginPpm = scaled(margin, 6)
    if (marginPpm > 990000n) throw RangeError('Invalid margin')
    const usdCost = cents(offer.costUsd ?? 0),
      myrCost = cents(offer.costMyr ?? 0)
    if (offer.costUsd == null && offer.costMyr == null) throw Error('Missing costs: ' + key)
    if (offer.taxable) output.taxable.push(key)
    if (offer.taxIncluded) output.included.push(key)
    if (offer.from) output.from.push(key)
    if (!market) continue
    const rate = scaled(market.rates.USD)
    const price = offer.myr == null ? base : toUsd(offer.myr, market.rates.USD)
    const net = offer.taxIncluded ? roundRatio(BigInt(price) * 10000n, 10000n + BigInt(taxBps)) : price
    const cost = BigInt(usdCost) * rate + BigInt(myrCost) * rateScale
    const divisor = (1000000n - marginPpm) * rate
    const floor = Number((cost * 1000000n + divisor - 1n) / divisor)
    if (!net || net < floor) throw Error(key + ' below margin floor. Review before publishing.')
    report[key] = {
      cost: Number(cost) / Number(rate) / 100,
      profit: (net - Number(cost) / Number(rate)) / 100,
      margin: 1 - Number(cost) / Number(rate) / net,
      floor: floor / 100,
    }
    output.prices[key] = price
  }
  return { output, report }
}
// Public gross prices do not imply zero costs. Private costs, when supplied,
// still pass the existing margin checks before a release can proceed.
export function storefront(input = {}, market = null) {
  const result = publish(input, market)
  const { output } = result
  if (output.taxBps !== 800)
    throw Error('Review published gross prices before changing the approved tax rate')
  for (const key of services) {
    const gross = cents(catalogue[key])
    if (!gross) throw Error('Missing approved price for ' + key)
    if (input.offers?.[key] && market) {
      const approved = output.included.includes(key)
        ? output.prices[key]
        : output.prices[key] +
          (output.taxable.includes(key) ? roundRatio(BigInt(output.prices[key]) * 800n, 10000n) : 0)
      if (approved !== gross) throw Error('Private and public prices differ for ' + key)
    }
    if (market) output.prices[key] = gross
  }
  output.included = [...services]
  output.taxable = [...services]
  output.from = [...new Set([...startingPrices, ...output.from])]
  return result
}
export function load() {
  const raw = process.env.KITAFOLD_CONFIG
    ? readFileSync(process.env.KITAFOLD_CONFIG, 'utf8')
    : process.env.KITAFOLD_CONFIG_JSON
  let input = {}
  if (raw) {
    try {
      input = JSON.parse(raw)
    } catch {
      throw Error('Invalid private pricing JSON')
    }
  }
  if (process.env.KITAFOLD_INQUIRY_URL) input.inquiry = process.env.KITAFOLD_INQUIRY_URL
  return storefront(input, readCache())
}
if (process.argv[1] === import.meta.filename) console.table(load().report)
