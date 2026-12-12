// Run only during a build. Never distribute cost data in the static site.
import { readFileSync } from 'node:fs'
import { services, cents } from '../pricing.mjs'
function number(n, min, max) {
  if (!Number.isFinite(n) || n < min || n > max) throw Error('Invalid financial setting')
  return n
}
export function publish(input, now = Date.now()) {
  const { whatsapp = '', fx, offers = {}, margin } = input
  if (whatsapp !== '' && !/^[1-9]\d{6,14}$/.test(whatsapp))
    throw Error('Use international WhatsApp digits only')
  const output = { whatsapp, prices: {}, fx: null },
    report = {}
  if (fx) {
    const time = Date.parse(fx.checkedAt)
    if (!Number.isFinite(time) || time > now || !fx.checkedAt.endsWith('Z'))
      throw Error('Invalid UTC verification time')
    const expires = time + number(fx.validHours, 1, 168) * 3600000
    if (expires > now)
      output.fx = {
        myrPerUsd: number(fx.myrPerUsd, 0.01, 100),
        checkedAt: new Date(time).toISOString(),
        expires,
      }
  }
  for (const [key, offer] of Object.entries(offers)) {
    if (!services.includes(key)) throw Error('Unknown service ' + key)
    const { usd, costUsd, costMyr = 0 } = offer
    number(usd, 0.01, 1e7)
    if (Math.abs(usd - cents(usd) / 100) > 1e-8) throw Error('USD needs cent precision')
    number(margin, 0, 0.99)
    number(costMyr, 0, 1e7)
    if (costMyr && !output.fx) throw Error('Verify rate for MYR costs')
    const cost = number(costUsd, 0, 1e7) + (costMyr ? costMyr / output.fx.myrPerUsd : 0)
    const floor = Math.ceil((cost / (1 - margin)) * 100 - 1e-7) / 100
    report[key] = { cost, profit: usd - cost, margin: (usd - cost) / usd, floor }
    if (usd < floor)
      throw Error(key + ' below margin floor ' + floor + ' USD. Review before publishing.')
    output.prices[key] = cents(usd)
  }
  return { output, report }
}
export function load() {
  const config = process.env.KITAFOLD_CONFIG
  return publish(config ? JSON.parse(readFileSync(config, 'utf8')) : {})
}
if (process.argv[1] === import.meta.filename) console.table(load().report)
