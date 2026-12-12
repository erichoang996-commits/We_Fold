export const services = ['web', 'brand', 'app', 'creative', 'film', 'shop', 'seo', 'retainer', 'care']
export const monthly = ['seo', 'retainer', 'care']
export const cents = (n) => Math.round(n * 100)
export function calculate(items, config) {
  const lines = services
    .filter((key) => items[key] > 0)
    .map((key) => {
      const n = items[key]
      if (!Number.isInteger(n) || n > 99) throw RangeError(key)
      const price = config.prices[key]
      return { key, n, monthly: monthly.includes(key), total: price == null ? null : price * n }
    })
  return {
    lines,
    groups: [false, true].map((recurring) => {
      const group = lines.filter((line) => line.monthly === recurring)
      const usd = group.some((line) => line.total == null)
        ? null
        : group.reduce((sum, line) => sum + line.total, 0)
      return {
        count: group.length,
        usd,
        myr: usd == null || !config.fx ? null : Math.round(usd * config.fx.myrPerUsd),
      }
    }),
  }
}
