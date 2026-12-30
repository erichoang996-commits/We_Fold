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
import { makeScope } from '../src/package-scope.mjs'
import { locales } from '../src/text.mjs'

// A new page must be reachable in every published translation, including deep links from the finder and FAQ.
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
    // A public portfolio or quote must never advertise an internal sign-in URL.
    assert.doesNotMatch(html, /kitagota\.my\/ride1\/(?:owner|driver|merchant|admin|support)/i)
    if (path.endsWith('/work/index.html')) {
      assert.equal((html.match(/data-kind="project"/g) || []).length, 4)
      assert.equal((html.match(/class="website-desc"/g) || []).length, 4)
      assert.match(html, /href="https:\/\/go\.kitagota\.my\/ride1\/customer\/"/)
      for (const role of ['owner', 'driver', 'merchant'])
        assert.ok(html.includes(`href="#kita-go-${role}"`))
    }
    const direct = html.match(/<div class="footer-direct">(.*?)<\/div>/s)?.[1] || ''
    assert.ok(direct.includes('href="https://wa.me/601128347635"'), path)
    assert.ok(direct.includes('href="mailto:Sales@kitafold.com"'), path)
    pages.set(path, html)
  }
  assert.equal(pages.size, Object.keys(locales).length * 19 + 24 + 15)
  for (const [path, html] of pages) {
    for (const [, href] of html.matchAll(/<a [^<>]*?href="(.*?)"/g)) {
      if (/^(https:|mailto:)/.test(href)) continue
      const target = new URL(href, 'https://kitafold.com' + path)
      const linked = pages.get(target.pathname.endsWith('/') ? target.pathname + 'index.html' : target.pathname)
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
      if (page === 'quote') {
        assert.deepEqual(offers.map((o) => o.price).sort(), Object.values(catalogue).sort())
        const { quoteScopes } = JSON.parse(html.match(/<script type="application\/json" id="state">(.*?)<\/script>/s)[1])
        assert.deepEqual(Object.fromEntries([...packages, 'web'].map(k => [k, quoteScopes[k].count])), {
          landing: 1, personal: 1, portfolio: 3, business: 5, corporate: 3, catalog: 3, shop: 4, industry: 4,
          motionSite: 5, interactiveSite: 8, premiumSite: 12, immersiveSite: 5, cmsSite: 4, memberSite: 5,
          bookingSystem: 5, storeSystem: 6, crmSystem: 4, saasPlatform: 5, supportSystem: 5, web: 5,
        })
        for (const k of [...packages, 'web', 'seo', ...carePlans, 'supportSetup']) {
          assert.ok(quoteScopes[k].facts && quoteScopes[k].features, lang + '/' + k)
          assert.ok(html.includes('data-package="' + k + '"'), lang + '/' + k)
        }
      }
      for (const offer of offers) assert.equal(offer.priceCurrency, 'USD')
      if (!['faq', 'process'].includes(page)) assert.ok(offers.some((o) => o.price === '108.00'))
      if (page) assert.ok(offers.some((o) => o.price === '388.00'))
      assert.doesNotMatch(
        html,
        /710\.52|1499\.01|costMyr|costUsd|"margin"|undefined|data-key="(brand|film|app|saas|ai|graphic|care|retainer|creative)"/,
      )
      if (page === 'services') {
        assert.equal((html.match(/class="round" href=/g) || []).length, Object.keys(catalogue).length)
        for (const target of ['web-design', 'ecommerce', 'seo'])
          assert.ok(html.includes('data-guide="' + target + '"') && html.includes('/' + target + '/index.html#guide"'))
        assert.ok(!html.includes('class="price-section"'))
        for (const key of Object.keys(catalogue)) {
          assert.ok(html.includes('/pricing/index.html#service-' + key + '"'))
          assert.ok(html.includes('data-share="' + key + '"'))
        }
      }
      if (page === 'pricing') {
        const t = catalogueText(lang)
        const scope = makeScope(lang, t)
        assert.equal((html.match(/data-kind="/g) || []).length, 52)
        for (const key of Object.keys(catalogue)) {
          assert.ok(html.includes('/quote/index.html?add=' + key + '"'), lang + '/' + key)
          if (t[key]) {
            assert.ok(html.includes('id="service-' + key + '">' + t[key] + '</h3>'))
            const expected = scope.render(key) ? '<div class="scope-work">' + scope.feature(key) + '</div>' : '<small>' + t[key+'D'] + '</small>'
            assert.ok(html.includes(expected), lang + '/' + key)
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
  assert.equal(packages.length, 19)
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

test('public pages have clean links, distinct metadata and reciprocal language alternates', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'kita-search-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  for (const f of ['build.mjs', 'index.html', 'style.css', 'pricing.mjs', 'site.js', 'sculpture.js'])
    copyFileSync(f, join(cwd, f))
  for (const folder of ['tools', 'src', 'assets']) symlinkSync(resolve(folder), join(cwd, folder), 'dir')
  const cache = join(cwd, 'market.json')
  writeFileSync(cache, JSON.stringify(sampleMarket))
  const env = {
    KITAFOLD_RATE_CACHE: cache,
    KITAFOLD_GOOGLE_VERIFICATION: 'sample-verification',
    KITAFOLD_BING_VERIFICATION: 'sample-bing-123',
  }
  execFileSync(process.execPath, ['build.mjs', '--public'], { cwd, env })
  const base = join(cwd, 'dist')
  checkRoutes(base)
  const read = (name) => readFileSync(join(base, name), 'utf8')
  assert.match(read('robots.txt'), /Allow: \/\nSitemap: https:\/\/kitafold.com\/sitemap.xml/)
  const urls = new Set([...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]))
  const names = new Set(), summaries = new Set()
  const logo = readFileSync(join(base, 'assets/kitafold-share.png'))
  assert.equal(logo.toString('hex', 0, 8), '89504e470d0a1a0a')
  assert.deepEqual([logo.readUInt32BE(16), logo.readUInt32BE(20)], [1200, 1200])
  assert.ok(read('assets/favicon.svg').includes('url(#lift)'))
  assert.equal(read('assets/k.svg'), readFileSync('assets/k.svg', 'utf8'))
  for (const url of urls) {
    const { pathname } = new URL(url)
    const html = read(pathname + 'index.html')
    const lang = html.match(/<html lang="([^"]+)"/)[1]
    const slug = lang === 'en' ? pathname.slice(1) : pathname.slice(lang.length + 2)
    if (slug === 'work/') {
      assert.equal((html.match(/data-kind="demo"/g) || []).length, 8)
      assert.equal((html.match(/data-kind="project"/g) || []).length, 4)
      assert.doesNotMatch(html, /data-kind="reference"|class="sample-selector"/)
    }
    if (slug === '') {
      const work = html.split('id="projects"')[1].split('</section>')[0]
      const photos = [...work.matchAll(/class="work-photo".*?src="([^"]+)"/g)].map(match => match[1])
      assert.equal(photos.length, 12)
      assert.equal(new Set(photos).size, photos.length)
      assert.ok(photos.some(src => src.endsWith('/01-rs-antique.webp')))
      assert.doesNotMatch(work, /class="tour-link"/)
      assert.match(work, /id="tour-player"/)
      assert.match(work, /class="reel-sound"/)
      assert.match(html, /class="watch" id="showreel"/)
      assert.ok(work.includes('data-audio="' + (lang.startsWith('zh') ? 'zh' : 'en') + '"'))
      assert.doesNotMatch(work, /src="[^"]*tour-.*?mp4/)
      assert.doesNotMatch(work, /data-demo=|sample-corporate|sample-shop/)
    }
    const artwork = [...html.matchAll(/<img\b[^>]*? src="([^"]+)"/g)]
      .map(match => match[1])
      .filter(src => !src.endsWith('/k.svg') && !src.includes('/flags/'))
    assert.equal(new Set(artwork).size, artwork.length, 'Repeated image in ' + url)
    const head = html.split('</head>')[0]
    const tag = '<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NRD95GT2"'
    assert.equal(head.split(tag).length, 2)
    assert.doesNotMatch(head, /<template|<iframe/)
    assert.ok(head.indexOf("gtag('consent', 'default'") > 0)
    assert.ok(head.indexOf("gtag('consent', 'default'") < head.indexOf(tag))
    assert.match(head, /analytics_storage: 'denied'/)
    assert.equal(html.split('data-ga="G-R8XEL5Q5TQ"').length, 2)
    assert.equal((html.match(/<h1\b/g) || []).length, 1, url)
    assert.doesNotMatch(html, /<a [^<>]*?href="[^"]*index\.html|name="robots" content="noindex/)
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
    assert.equal(graph.url, url)
    assert.equal(graph.inLanguage, lang)
    assert.equal(graph.author.name, 'Eric')
    assert.equal(graph.author.image, 'https://kitafold.com/assets/eric.webp')
    const regional = /^(malaysia|singapore)\//.test(slug)
    if (regional) {
      const country = slug.startsWith('malaysia/') ? 'Malaysia' : 'Singapore'
      assert.ok(['en','zh-Hans','ms'].includes(lang))
      assert.equal(graph.breadcrumb.itemListElement.at(-1).item, url)
      assert.ok(html.includes('data-local-currency="' + (country==='Malaysia' ? 'MYR' : 'SGD') + '"'))
      assert.ok(html.includes('data-estimate=') && html.includes('data-share='))
      if (slug.split('/').length > 2) {
        assert.equal(graph['@type'],'Article')
        assert.equal(graph.spatialCoverage.name,country)
        assert.equal(graph.headline,html.match(/<h1>([^<]+)<\/h1>/)[1])
        assert.ok(html.includes('property="og:type" content="article"'))
      } else {
        assert.equal(graph.about.areaServed.name,country)
        assert.ok(graph.mainEntity.itemListElement.every(o=>o.priceCurrency==='USD'))
      }
    }
    const industry = /^(industries|social-or-website)\//.test(slug)
    if (industry) {
      assert.ok(['en','zh-Hans','ms'].includes(lang))
      assert.equal(graph.breadcrumb.itemListElement.at(-1).item,url)
      assert.ok(html.includes('experience.js'))
      if (slug.startsWith('industries/') && slug!=='industries/') {
        assert.ok(graph.mainEntity.itemListElement.every(o=>o.priceCurrency==='USD'))
        assert.deepEqual(graph.about.areaServed.map(e=>e.name),['Malaysia','Singapore'])
        assert.ok(html.includes('id="kit-demo"'))
      }
    }
    const branded = industry || regional || ['', 'studio/', 'contact/', 'consultation/', 'meeting/', 'pricing/'].includes(slug)
    const image = 'https://kitafold.com/assets/' + (branded ? 'kitafold-share.png' : 'fold-0.webp')
    assert.equal(graph.image, image)
    for (const tag of ['og:image', 'twitter:image']) {
      assert.equal(head.split(`"${tag}"`).length, 2)
      assert.ok(head.includes(`"${tag}" content="${image}"`), url)
      if (branded) assert.ok(head.includes(`"${tag}:alt" content="KitaFold"`), url)
    }
    if (branded) {
      assert.ok(head.includes('"og:image:type" content="image/png"'))
      assert.ok(head.includes('"og:image:width" content="1200"'))
      assert.ok(head.includes('"og:image:height" content="1200"'))
    }
    assert.equal(graph.isPartOf.name, 'KitaFold')
    names.add(graph.name)
    summaries.add(graph.description)
    assert.ok(graph.name && graph.description)
    const links = new Map([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
      .map(([, code, href]) => [code, href]))
    const available = regional || industry ? ['en','zh-Hans','ms'] : Object.keys(locales)
    assert.equal(links.size, available.length + 1)
    for (const code of [...available, 'x-default']) {
      const target = 'https://kitafold.com/' + (['en','x-default'].includes(code) ? '' : code + '/') + slug
      assert.ok(urls.has(target), target)
      assert.equal(links.get(code), target)
    }
    if (slug === 'quote/') {
      assert.equal((html.match(/data-reference-cents="19400"/g) || []).length, 2)
      assert.ok(html.includes('/web-design/#guide"'))
    }
    if (slug === 'pricing/') {
      const stateOf = html => JSON.parse(html.match(/<script type="application\/json" id="state">(.*?)<\/script>/s)[1])
      const {share, t} = stateOf(html)
      assert.equal(share.items.all.url, url + '#catalogue')
      assert.equal(Object.keys(share.items).length, Object.keys(catalogue).length + 11)
      const viewed = new Set()
      for (const [id, item] of Object.entries(share.items)) {
        if (id === 'all') continue
        const [key, n] = id.split('-')
        assert.ok(html.includes(`data-share="${key}"`))
        assert.ok(item.url.startsWith(url) && !viewed.has(item.url) && !urls.has(item.url))
        viewed.add(item.url)
        const card = read(new URL(item.url).pathname + 'index.html')
        assert.doesNotMatch(card, /undefined|\[object Object\]|PRIVATE-NOTE/)
        assert.ok(card.includes(`<h1>${t[key]}</h1>`))
        assert.ok(card.includes(`<link rel="canonical" href="${url}">`))
        assert.ok(card.includes('name="robots" content="noindex,follow"'))
        assert.ok(card.includes(`property="og:url" content="${item.url}"`))
        assert.ok(card.includes('property="og:image" content="https://kitafold.com/assets/kitafold-share.png"'))
        assert.ok(card.replaceAll('&amp;', '&').includes(`<title>${t[key]} · ${item.price} · ${item.period} · KitaFold · Eric</title>`))
        assert.ok(card.includes('/quote/?add=' + key + (key === 'languages' ? '&amp;langPages=' + (n || 1) : '') + '"'))
        assert.deepEqual(stateOf(card).share.items, {[key]: item})
        assert.ok(item.summary && item.period && item.price)
      }
    }
    if (['seo/', 'web-design/', 'ecommerce/'].includes(slug)) {
      assert.ok(html.includes('id="guide"'))
      assert.equal((html.match(/class="guide-index"/g) || []).length, 3)
      const keys = { 'web-design/': ['landing','business','motionSite'],
        'ecommerce/': ['catalog','shop','storeSystem'], 'seo/': ['seo'] }[slug]
      for (const k of keys) {
        assert.ok(html.includes('/quote/?add=' + k + '" data-estimate="' + k + '"'), url + k)
        assert.ok(html.includes('data-share="' + k + '"'))
      }
      assert.equal(graph.about['@type'], 'Service')
      assert.equal(graph.breadcrumb.itemListElement.at(-1).item, url)
      assert.ok(graph.mainEntity.itemListElement.length >= 4)
      assert.ok(graph.mainEntity.itemListElement.every(o => o.priceCurrency === 'USD' && Number(o.price) > 0))
    }
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'))
    assert.equal(html.includes('sample-verification'), pathname === '/')
    assert.equal(html.includes('sample-bing-123'), pathname === '/')
  }
  assert.equal(names.size, urls.size)
  assert.equal(summaries.size, urls.size)
})
