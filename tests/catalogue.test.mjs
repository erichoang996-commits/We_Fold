import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, copyFileSync, rmSync, readFileSync, writeFileSync, symlinkSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { execFileSync } from 'node:child_process'
import { sampleMarket } from './example.mjs'
import { catalogue } from '../src/contact.mjs'
import { locales } from '../src/text.mjs'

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
  for (const lang of Object.keys(locales)) {
    const base = join(cwd, 'dist', lang === 'en' ? '' : lang)
    for (const page of ['', 'services', 'pricing', 'quote']) {
      const html = readFileSync(join(base, page, 'index.html'), 'utf8')
      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
      const offers = graph.mainEntity.itemListElement
      assert.equal(offers.length, page === '' ? 2 : Object.keys(catalogue).length)
      if (page === 'quote')
        assert.deepEqual(offers.map((o) => o.price).sort(), Object.values(catalogue).sort())
      for (const offer of offers) assert.equal(offer.priceCurrency, 'USD')
      assert.ok(offers.some((o) => o.price === '108.00'))
      if (page) assert.ok(offers.some((o) => o.price === '388.00'))
      assert.doesNotMatch(
        html,
        /710\.52|1499\.01|costMyr|costUsd|"margin"|undefined|data-key="(brand|film|app|saas|ai|graphic|care|retainer|creative)"/,
      )
      if (page === 'services') assert.equal((html.match(/class="round" href=/g) || []).length, 21)
    }
  }
  assert.throws(
    () => execFileSync(process.execPath, ['build.mjs', '--demo'], { cwd, env, stdio: 'pipe' }),
    /Test rates are disabled/,
  )
})
