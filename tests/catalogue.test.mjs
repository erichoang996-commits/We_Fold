import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, copyFileSync, rmSync, readFileSync, writeFileSync, symlinkSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { execFileSync } from 'node:child_process'
import { sampleMarket } from './example.mjs'
import { catalogue } from '../src/contact.mjs'
import { catalogueText } from '../src/catalogue-text.mjs'
import { calculate, carePlans, motionCarePlans, packages, startingPrices } from '../pricing.mjs'
import { storefront } from '../tools/finance.mjs'
import { locales } from '../src/text.mjs'

// A new page must be reachable in every language, including deep links from the finder and FAQ.
function checkRoutes(dir) {
  const sitemap = readFileSync(join(dir, 'sitemap.xml'), 'utf8')
  const pages = new Map()
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const path = new URL(url).pathname + 'index.html'
    const html = readFileSync(join(dir, path), 'utf8')
    assert.ok(html.includes(`rel="canonical" href="${url}"`))
    assert.doesNotMatch(
      html.split('<script type="application/json" id="state">')[0],
      /\{provider\}|undefined|Cuberto/,
    )
    pages.set(path, html)
  }
  assert.equal(pages.size, Object.keys(locales).length * 11)
  for (const [path, html] of pages) {
    for (const [, href] of html.matchAll(/<a [^<>]*?href="(.*?)"/g)) {
      if (/^(https:|mailto:)/.test(href)) continue
      const target = new URL(href, 'https://kitafold.com' + path)
      const linked = pages.get(target.pathname)
      assert.ok(linked, `${path} to ${href}`)
      const hash = target.hash.slice(1)
      if (hash.startsWith('demo-')) {
        const key = hash === 'demo-business' ? 'corporate' : hash.slice(5)
        assert.ok(linked.includes(`data-demo="${key}"`))
      } else if (hash) assert.ok(linked.includes(`id="${hash}"`), `${path} to ${href}`)
    }
  }
}

// Never write test prices or rates into the deployable build or its cache.
test('isolated configured build exposes only USD offers with no private cost data in 15 locales', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'kita-build-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  for (const f of ['build.mjs', 'index.html', 'style.css', 'pricing.mjs', 'site.js', 'sculpture.js'])
    copyFileSync(f, join(cwd, f))
  for (const folder of ['tools', 'src', 'assets']) symlinkSync(resolve(folder), join(cwd, folder), 'dir')
  const file = join(cwd, 'market.json')
  writeFileSync(file, JSON.stringify(sampleMarket))
  const secret = {
    margin: 0.1,
    offers: {
      business: { myr: '1499.01', taxable: true, costMyr: '710.52' },
      seo: { usd: 108, costUsd: 1, taxable: true, taxIncluded: true },
    },
  }
  const env = { CI: 'true', KITAFOLD_RATE_CACHE: file, KITAFOLD_CONFIG_JSON: JSON.stringify(secret) }
  execFileSync(process.execPath, ['build.mjs'], { cwd, env })
  checkRoutes(join(cwd, 'dist'))
  for (const lang of Object.keys(locales)) {
    const base = join(cwd, 'dist', lang === 'en' ? '' : lang)
    for (const page of ['', 'services', 'pricing', 'quote', 'process', 'faq']) {
      const html = readFileSync(join(base, page, 'index.html'), 'utf8')
      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
      const offers = graph.mainEntity.itemListElement
      assert.equal(offers.length, { '': 5, process: 1, faq: 3 }[page] ?? Object.keys(catalogue).length)
      if (page === 'quote')
        assert.deepEqual(offers.map((o) => o.price).sort(), Object.values(catalogue).sort())
      for (const offer of offers) assert.equal(offer.priceCurrency, 'USD')
      if (!['faq', 'process'].includes(page)) assert.ok(offers.some((o) => o.price === '108.00'))
      if (page) assert.ok(offers.some((o) => o.price === '388.00'))
      assert.doesNotMatch(
        html,
        /710\.52|1499\.01|costMyr|costUsd|"margin"|undefined|data-key="(brand|film|app|saas|ai|graphic|care|retainer|creative)"/,
      )
      if (page === 'services')
        assert.equal((html.match(/class="round" href=/g) || []).length, Object.keys(catalogue).length - 2)
      if (page === 'pricing') {
        const t = catalogueText(lang)
        assert.equal((html.match(/data-kind="/g) || []).length, 50)
        for (const key of Object.keys(catalogue)) {
          assert.ok(html.includes('/quote/index.html?add=' + key + '"'), lang + '/' + key)
          if (t[key]) {
            assert.ok(html.includes('id="service-' + key + '">' + t[key] + '</h3>'))
            assert.ok(html.includes('<small>' + t[key + 'D'] + '</small>'))
          }
        }
      }
    }
  }
  assert.throws(
    () => execFileSync(process.execPath, ['build.mjs', '--demo'], { cwd, env, stdio: 'pipe' }),
    /Test rates are disabled/,
  )
})

test('motion and system quotes separate the initial deposit and one care subscription', () => {
  const config = storefront({}, sampleMarket).output
  assert.equal(packages.length, 18)
  assert.equal(carePlans.length, 7)
  assert.deepEqual(motionCarePlans.filter((key) => startingPrices.includes(key)), ['immersiveCare'])
  const { groups: [once, recurring] } = calculate(
    { interactiveSite: 1, logoMotion: 1, interactiveCare: 1 },
    config,
  )
  assert.deepEqual(
    [once.subtotal, once.tax, once.usd, once.deposit, once.balance],
    [72222, 5778, 78000, 39000, 39000],
  )
  assert.deepEqual([recurring.usd, recurring.deposit], [7119, null])
  for (const plan of motionCarePlans)
    assert.throws(() => calculate({ maintenance: 1, [plan]: 1 }, config), /one maintenance plan/)
})
