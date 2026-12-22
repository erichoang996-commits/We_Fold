// Shared by the static builder and browser. Monetary amounts are integer minor units.
// Rates are decimal strings, expressed as MYR per ONE unit of foreign currency.
// Only customer-facing services go in the catalogue, inquiry links and calculator.
export const coreServices = ['web', 'seo']
export const inactiveServices = [
  'brand',
  'app',
  'creative',
  'film',
  'retainer',
  'care',
  'graphic',
  'ai',
  'saas',
]
export const motionSites = ['motionSite', 'interactiveSite', 'premiumSite', 'immersiveSite']
export const systemSites = [
  'cmsSite',
  'memberSite',
  'bookingSystem',
  'storeSystem',
  'crmSystem',
  'saasPlatform',
  'supportSystem',
]
export const motionExtras = [
  'textReveal',
  'buttonMotion',
  'imageReveal',
  'customCursor',
  'smoothScroll',
  'parallax',
  'pageTransition',
  'projectGallery',
  'brandIntro',
  'logoMotion',
  'soundEffects',
  'scrollTimeline',
  'productViewer',
]
export const motionCarePlans = ['motionCare', 'interactiveCare', 'premiumCare', 'immersiveCare']
export const standardSites = [
  'landing',
  'personal',
  'portfolio',
  'business',
  'corporate',
  'catalog',
  'shop',
  'industry',
]
export const packages = [...standardSites, ...motionSites, ...systemSites]
export const standardCarePlans = ['maintenance', 'standardCare', 'shopCare']
export const carePlans = [...standardCarePlans, ...motionCarePlans]
export const standardExtras = [
  'simplePage',
  'pages',
  'languages',
  'scheduling',
  'supportSetup',
  'features',
  'audit',
  'localProfile',
  'tracking',
  'localeSeo',
  'productBatch',
]
export const oneTimeExtras = [...standardExtras, ...motionExtras]
export const extras = [...oneTimeExtras, ...carePlans]
export const monthly = ['seo', ...carePlans]
export const services = ['web', ...packages, ...oneTimeExtras, ...monthly]
export const startingPrices = [
  ...motionSites,
  ...systemSites,
  ...motionExtras,
  'immersiveCare',
  'web',
  'landing',
  'scheduling',
  'supportSetup',
  'features',
  'audit',
  'localProfile',
  'tracking',
  'localeSeo',
  'productBatch',
]

// USD cents per additional language, applied once per translated page.
// 11 means that the project exceeds the published ten-page limit.
export const languageLimit = 10
export function languageUnit(firstPage, pageCount) {
  if (!Number.isInteger(pageCount) || pageCount < 1 || pageCount > languageLimit + 1)
    throw RangeError('Invalid page count')
  if (firstPage == null || pageCount > languageLimit) return null
  return firstPage + 1250 * Math.min(4, pageCount - 1) + 1200 * Math.max(0, pageCount - 5)
}
export function languagePageLabel(pageCount) {
  return pageCount > languageLimit ? languageLimit + 1 + '+' : String(pageCount)
}
export const currencies = {
  USD: ['US', 'US$'],
  MYR: ['MY', 'RM'],
  SGD: ['SG', 'S$'],
  VND: ['VN', '₫'],
  THB: ['TH', '฿'],
  KHR: ['KH', '៛'],
  CNY: ['CN', '¥'],
  IDR: ['ID', 'Rp'],
  PHP: ['PH', '₱'],
  BND: ['BN', 'B$'],
  MMK: ['MM', 'K'],
  JPY: ['JP', '¥'],
  KRW: ['KR', '₩'],
  HKD: ['HK', 'HK$'],
  TWD: ['TW', 'NT$'],
  INR: ['IN', '₹'],
  AUD: ['AU', 'A$'],
  NZD: ['NZ', 'NZ$'],
  GBP: ['GB', '£'],
  CAD: ['CA', 'C$'],
  EUR: ['EU', '€'],
  CHF: ['CH', 'CHF'],
  AED: ['AE', 'د.إ'],
  SAR: ['SA', 'ر.س'],
}
export const eurozone = 'AT BE BG HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES'.split(' ')
export const rateScale = 1000000000000n
export function scaled(value, places = 12) {
  const s = String(value)
  const match = /^(\d{1,12})(?:\.(\d+))?$/.exec(s)
  if (!match || (match[2]?.length || 0) > places) throw RangeError('Invalid decimal')
  return BigInt(match[1] + (match[2] || '').padEnd(places, '0'))
}
export function roundRatio(n, d) {
  if (d <= 0n || n < 0n) throw RangeError('Invalid amount or denominator')
  const result = (n * 2n + d) / (2n * d)
  if (result > BigInt(Number.MAX_SAFE_INTEGER)) throw RangeError('Amount too large')
  return Number(result)
}
export function cents(n) {
  const value = scaled(n, 2)
  if (value > 1000000000n) throw RangeError('Amount too large')
  return Number(value)
}
export function toUsd(myr, usdRate) {
  return roundRatio(scaled(myr, 2) * rateScale, scaled(usdRate))
}
export function decimalString(n, places = 12) {
  const s = String(n).padStart(places + 1, '0')
  return (s.slice(0, -places) + '.' + s.slice(-places)).replace(/\.?0+$/, '')
}
export function countryCurrency(region) {
  const code = String(region || '').toUpperCase()
  if (eurozone.includes(code)) return 'EUR'
  return Object.keys(currencies).find((k) => currencies[k][0] === code) || 'USD'
}
export function validCurrency(code, market) {
  return (
    code === 'USD' ||
    (Object.hasOwn(currencies, code) &&
      Number(market?.rates?.USD) > 0 &&
      Number(market?.rates?.[code]) > 0)
  )
}
export function detectCurrency(preference, country, browserLocale, market) {
  if (preference && preference !== 'auto' && Object.hasOwn(currencies, preference))
    return validCurrency(preference, market) ? preference : 'USD'
  let region = /^[a-z]{2}$/i.test(country || '') ? country : null
  if (!region && browserLocale) {
    try {
      region = new Intl.Locale(browserLocale).region
    } catch {}
  }
  const code = countryCurrency(region)
  return validCurrency(code, market) ? code : 'USD'
}
const unitDigits = new Map()
export function currencyDigits(code) {
  if (!unitDigits.has(code))
    unitDigits.set(
      code,
      new Intl.NumberFormat('en', { style: 'currency', currency: code }).resolvedOptions()
        .maximumFractionDigits,
    )
  return unitDigits.get(code)
}
export function convert(usdCents, code, market) {
  if (usdCents == null || !validCurrency(code, market)) return null
  if (code === 'USD') return usdCents
  return roundRatio(
    BigInt(usdCents) * scaled(market.rates.USD) * 10n ** BigInt(currencyDigits(code)),
    100n * scaled(market.rates[code]),
  )
}
export function formatMoney(value, code, locale) {
  if (value == null) return ''
  const digits = currencyDigits(code)
  const symbol = currencies[code][1]
  const amount = new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value / 10 ** digits)
  if (['VND', 'KHR'].includes(code)) return amount + ' ' + symbol
  return symbol + (['SAR', 'CHF', 'AED'].includes(code) ? ' ' : '') + amount
}
export function calculate(items, config, languagePages = 1) {
  if (carePlans.filter((key) => items[key] > 0).length > 1)
    throw RangeError('Select one maintenance plan')
  const taxBps = BigInt(config.taxBps ?? 800)
  const lines = services
    .filter((k) => items[k] != null && items[k] !== 0)
    .map((key) => {
      const n = items[key]
      if (!Number.isInteger(n) || n < 1 || n > 99) throw RangeError(key)
      const price =
        key === 'languages' ? languageUnit(config.prices[key], languagePages) : config.prices[key]
      const taxable = config.taxable.includes(key)
      const included = config.included.includes(key)
      const total = price == null ? null : price * n
      // Explicitly tax-inclusive offers retain their published gross, even on rounding ties.
      const net =
        total == null ? null : included ? roundRatio(BigInt(total) * 10000n, 10000n + taxBps) : total
      return {
        key,
        n,
        ...(key === 'languages' ? { languagePages } : {}),
        monthly: monthly.includes(key),
        taxable,
        included,
        from: config.from.includes(key),
        net,
        total,
      }
    })
  const groups = [false, true].map((recurring) => {
    const group = lines.filter((l) => l.monthly === recurring)
    const summary = {
      count: group.length,
      recurring,
      from: group.some((l) => l.from),
      taxable: group.some((l) => l.taxable),
    }
    if (!group.length || group.some((l) => l.net == null))
      return { ...summary, subtotal: null, tax: null, usd: null, deposit: null, balance: null }
    const sum = (fn) => group.reduce((acc, l) => acc + fn(l), 0)
    // Reverse the tax on the gross subtotal once. Allocate any rounding cent
    // across lines so displayed net prices, tax and the approved gross reconcile.
    let inclusiveGross = 0n,
      inclusiveNet = 0
    for (const line of group.filter((l) => l.included)) {
      inclusiveGross += BigInt(line.total)
      const net = roundRatio(inclusiveGross * 10000n, 10000n + taxBps)
      line.net = net - inclusiveNet
      inclusiveNet = net
    }
    const subtotal = sum((l) => l.net)
    const taxable = sum((l) => (l.taxable && !l.included ? l.net : 0))
    const includedTax = sum((l) => (l.included ? l.total - l.net : 0))
    const tax = includedTax + roundRatio(BigInt(taxable) * taxBps, 10000n)
    const usd = subtotal + tax
    const deposit = recurring ? null : roundRatio(BigInt(usd), 2n)
    return { ...summary, subtotal, tax, usd, deposit, balance: recurring ? null : usd - deposit }
  })
  return { lines, groups }
}
export function unitQuote(key, config, languagePages = 1) {
  return calculate({ [key]: 1 }, config, languagePages).groups[monthly.includes(key) ? 1 : 0]
}
