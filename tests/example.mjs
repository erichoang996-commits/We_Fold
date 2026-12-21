// Deliberately synthetic arithmetic fixtures. Never read by the default build or by CI deployments.
import { publish } from '../tools/finance.mjs'
import { catalogue } from '../src/contact.mjs'
import { services, oneTimeExtras, carePlans, motionSites, systemSites, startingPrices } from '../pricing.mjs'
export const sampleMarket = {
  date: '2024-01-02',
  checkedAt: '2024-01-02T05:10:00.000Z',
  source: 'api',
  rates: {
    USD: '4.1725',
    MYR: '1',
    SGD: '3.213',
    VND: '0.00016',
    THB: '0.12',
    KHR: '0.001',
    CNY: '0.58',
    IDR: '0.00025',
    PHP: '0.075',
    BND: '3.213',
    MMK: '0.002',
    JPY: '0.028',
    KRW: '0.003',
    HKD: '0.53',
    TWD: '0.13',
    INR: '0.05',
    AUD: '2.7',
    NZD: '2.4',
    GBP: '5.3',
    CAD: '3',
    EUR: '4.5',
    CHF: '4.7',
    AED: '1.14',
    SAR: '1.11',
  },
}
export function example() {
  const offers = Object.fromEntries(
    services.map((key, i) => [key, { myr: (i + 1) * 80, taxable: true, costMyr: 10 }]),
  )
  for (const key of [...oneTimeExtras, ...carePlans, ...motionSites, ...systemSites])
    offers[key] = { usd: catalogue[key], taxable: true, taxIncluded: true, costMyr: 10 }
  offers.business = { myr: '1499.01', taxable: true, costMyr: 100 }
  offers.web = { ...offers.business, from: true }
  offers.pages = { usd: '118.65', taxable: true, costMyr: 10 }
  offers.seo = { usd: '108.00', taxable: true, taxIncluded: true, costMyr: 10 }
  offers.maintenance = { myr: 100, taxable: false, costMyr: 10 }
  for (const key of startingPrices) offers[key].from = true
  return { ...publish({ offers, margin: 0.1 }, sampleMarket).output, demo: true }
}
