import { routes as industryRoutes, wordsFor, sectors } from './src/industries/copy.mjs'
import { industryPage, industryContent, directory as showDirectory, comparison, toolkit, quickFAQ } from './src/industries/index.mjs'
import { planner } from './src/industries/planner.mjs'
import { sharing, writeCards } from './src/share-pages.mjs'
import { icon } from './src/icons.mjs'
import { cpSync, mkdirSync, copyFileSync, writeFileSync, readFileSync } from 'node:fs'
import { copy, locales } from './src/text.mjs'
import { marketLanguages, marketRoutes, marketPage, renderMarket, marketLinks, published } from './src/markets/index.mjs'
import { languageMenu } from './src/languages.mjs'
import { featurePage, featureCopy } from './src/features.mjs'
import { examples, sampleArt, demoLabels } from './src/showcase.mjs'
import { openingPrint, portfolio, portfolioLabels, portfolioSection } from './src/portfolio.mjs'
import { homeSections, ribbon, homeOpening } from './src/home.mjs'
import { growthGuide } from './src/guides.mjs'
import { consultation, comparePlans, siteCase } from './src/consultation.mjs'
import { selfCheck } from './src/self-check.mjs'
import { specialties } from './src/service-copy.mjs'
import { serviceGuide, paymentExample, guideLink } from './src/buyer-guide.mjs'
import { discover, searchMetadata, serviceLinks, servicePage } from './src/discovery.mjs'
import { connectCopy, connectRoutes } from './src/connect-copy.mjs'
import { connectionPanel } from './src/connect.mjs'
import { analyticsCopy, googleTag } from './src/analytics-copy.mjs'
import { clientPages } from './src/client-pages.mjs'
import { customerCopy } from './src/customer-copy.mjs'
import { inquiryProvider } from './src/inquiry.mjs'
import { businessContact } from './src/contact.mjs'
import { load } from './tools/finance.mjs'
import { catalogueText } from './src/catalogue-text.mjs'
import { makeScope } from './src/package-scope.mjs'
import { billingText } from './src/billing-text.mjs'
import {
  services,
  coreServices,
  extras,
  standardSites,
  standardExtras,
  standardCarePlans,
  motionSites,
  motionExtras,
  motionCarePlans,
  systemSites,
  languageLimit,
  languagePageLabel,
  monthly,
  packages,
  inactiveServices,
  formatMoney,
  unitQuote,
} from './pricing.mjs'
const demo = process.argv.includes('--demo')
if (demo && process.env.CI) throw Error('Test rates are disabled for deployments')
const config = demo ? (await import('./tests/example.mjs')).example() : load().output
if (!demo) {
  config.whatsapp ||= businessContact.whatsapp
  config.inquiry ||= businessContact.inquiry
}
const dataDir = demo ? 'demo-dist' : 'dist'
const hosted = process.argv.includes('--public')
const template = readFileSync('index.html', 'utf8')
const openingScript = readFileSync('src/opening.js', 'utf8')
const primary = ['work', 'services', 'lab', 'pricing', 'studio']
const clientRoutes = ['process', 'faq', 'contact', 'privacy']
const pages = ['home', ...primary, 'quote', ...clientRoutes, ...connectRoutes, ...Object.keys(specialties)]
const langs = Object.keys(locales)
const domain = 'https://kitafold.com/'
const urls = []
const path = (lang, page) => (lang === 'en' ? '' : lang + '/') + (page === 'home' ? '' : page + '/')
const canonical = (lang, page) => domain + path(lang, page)
const arrow = (dir = 'up') =>
  `<svg class="arrow ${dir}" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 20 20 4M4 4h16v16"/></svg>`
const twoDigits = (n) => String(n).padStart(2, '0')
const save = (file, html) => writeFileSync(dataDir + '/' + file, html)
mkdirSync(dataDir + '/assets', { recursive: true })
for (const folder of ['flags', 'portfolio', 'thumbs', 'industries'])
  cpSync('assets/' + folder, dataDir + '/assets/' + folder, { recursive: true })
for (const file of ['experience.js','reach.css'])
  copyFileSync('src/industries/' + file, dataDir + '/' + file)
for (const file of ['markets.css', 'home.css', 'portfolio.css', 'portfolio.js', 'features.css', 'connect.css'])
  copyFileSync('src/' + file, dataDir + '/' + file)
save(
  'home.js',
  ['src/kinetic-fold.js', 'src/home.js'].map((file) => readFileSync(file, 'utf8')).join('\n'),
)
// uqr 0.1.2 (MIT), bundled locally to keep the destination out of external QR services.
save('share-qr.js', '/*\n' + readFileSync('src/vendor/uqr.LICENSE','utf8') + '*/\n' + readFileSync('src/vendor/uqr.mjs','utf8'))
copyFileSync('src/share.js',dataDir + '/share.js')
copyFileSync('src/share.css',dataDir + '/share.css')
copyFileSync('sculpture.js', dataDir + '/sculpture.js')
save('style.css', ['style.css', 'src/pricing.css', 'src/discovery.css', 'src/analytics.css', 'src/icons.css'].map(file => readFileSync(file, 'utf8')).join('\n'))
for (const file of [
  'LICENSE',
  'thai.woff2',
  'khmer.woff2',
  'inter-vietnamese.woff2',
  'k.svg',
  'kitafold-share.png',
  'eric.webp',
  'eric-small.webp',
  'eric-avatar.webp',
  'hero.webp',
  'playfair-display.woff2',
  'editorial.webp',
  ...[0, 1, 2].map((i) => 'chrome-' + i + '.webp'),
  'poster.webp',
  'showcase.webp',
  'inter-latin-wght-normal.woff2',
  'opening.m4a',
  'meet-eric.mp4',
  'fold.mp4',
  'mobile.mp4',
  'fold-small.webp',
  'anim0.mp4',
  'anim1.mp4',
  'anim2.mp4',
  ...[0, 1, 2].map((i) => 'fold-' + i + '.webp'),
])
  copyFileSync('assets/' + file, dataDir + '/assets/' + file)
// Use the same K artwork as the header, with contrast on light and dark tabs.
const mark = readFileSync('assets/k.svg', 'utf8').replace('<svg ', '<svg x="11" y="13" width="42" height="38" ')
save('assets/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#a3ff19"/>${mark}</svg>`)
const bundle = (files) => files.map((f) => readFileSync(f, 'utf8').replaceAll('export ', '')).join('\n')
save('features.js', bundle(['src/gallery.mjs', 'src/features.js']))
save('connect.js', bundle(['src/inquiry.mjs', 'src/connect.js']))
save('quote.js', bundle(['src/inquiry.mjs', 'src/industries/planner.js', 'src/quotation.js', 'src/pdf.js']))
save(
  'site.js',
  bundle([
    'pricing.mjs',
    'src/showcase-ui.js',
    'src/motion.js',
    'src/translate-options.js',
    'src/language-menu.js',
    'src/currency.js',
    'src/self-check.js',
    'src/analytics.js',
    'site.js',
  ]),
)
for (const lang of langs)
  for (const page of marketLanguages.includes(lang) ? pages.concat(marketRoutes, industryRoutes) : pages) {
    const local = marketPage(lang, page)
    const sector = industryPage(lang,page)
    const regional = !!(sector || local)
    const reach = wordsFor(lang)
    const dir = path(lang, page),
      root = '../'.repeat(dir.split('/').length - 1) || './'
    const d = consultation(lang)
    const t = { ...copy[lang], ...billingText(lang) }
    if (['pricing', 'services', 'quote'].includes(page) || specialties[page] || regional) Object.assign(t, catalogueText(lang))
    if (local || ['home', 'work', 'studio', 'lab', 'services'].includes(page)) Object.assign(t, demoLabels(lang))
    if (page === 'lab') Object.assign(t, featureCopy(lang))
    for (const key of inactiveServices) {
      delete t[key]
      delete t[key + 'D']
    }
    const url = canonical(lang, page)
    const link = (p, locale = lang) => root + path(locale, p) + (hosted ? '' : 'index.html')
    const btn = (p, label = t[p], type = 'ink', dir = 'up') =>
      `<a class="pill ${type}" aria-label="${label}" href="${link(p)}">${label} ${arrow(dir)}</a>`
    const c = customerCopy[lang]
    const words = connectCopy(lang)
    const connect = connectRoutes.includes(page)
    const directory = page === 'work' ? portfolioLabels(lang) : null
    const seo = discover({ lang, page, t, c, words, directory, config })
    const { title, desc, detail, pitch } = sector ? {...seo, title:sector.title+' — KitaFold', desc:sector.desc}
      : local ? { ...seo, title:local.title + ' — KitaFold', desc:local.intro } : seo
    d.pitch = reach?.pitch || pitch
    urls.push({ url, page, lang })
    mkdirSync(dataDir + '/' + dir, { recursive: true })
    const brand = (root,link) => `<a href="${link('home')}" class="logo"><img src="${root}assets/k.svg" width="38" height="34" alt="">KitaFold</a>`
    const logo = brand(root, link)
    const makeHeader = (root, link, localized, english, quoteURL) => `<header class="wrap">${brand(root, link)}
    <nav id="nav">${[...primary, 'process', 'faq', 'contact']
      .map(
        (p) =>
          `<a ${primary.includes(p) ? '' : 'class="secondary-nav"'} href="${link(p)}" ${p === page ? 'aria-current="page"' : ''}>${icon(p)}${clientRoutes.includes(p) ? c[p + 'Title'] : t[p]}</a>`,
      )
      .join(
        '',
      )}${page === 'home' ? `<a href="https://wa.me/${businessContact.whatsapp}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}WhatsApp</a>` : ''}</nav>
    <div class="actions">${languageMenu(lang, root, localized, english, regional ? marketLanguages : undefined)}
    <details class="currency"><summary aria-label="${t.currency}"><img class="flag" width="24" height="18" src="${root}assets/flags/us.svg" alt=""><b>USD</b><i></i></summary>
      <div class="currency-panel"><div class="spread"><strong>${t.currency}</strong><button data-info aria-label="${t.info}">ⓘ</button></div>
      <input type="search" aria-label="${t.searchFx}" placeholder="${t.searchFx}" autocomplete="off" spellcheck="false">
      <div id="fx-list"></div><small class="market-status"></small></div>
    </details>
    <a class="pill lime" aria-label="${t.talk}" href="${quoteURL}">${icon('quote')}${t.talk}</a><button id="menu" aria-controls="nav" aria-expanded="false" aria-label="${t.menu}"><b></b><b></b></button></div>
 </header>`
    const header = makeHeader(root, link, locale=>link(page, locale), canonical('en',page), link('quote'))
    const profile = `<section class="wrap intro profile">
      <div>
        <h1>${t.studioTitle}</h1>
        <p>${t.studioIntro}</p>
        <div class="cta">${btn('quote', t.quote, 'lime')}<a class="under" href="${link('services')}">${t.services} ${arrow()}</a></div>
      </div>
      <div class="fold-viewer">
    <div class="stage">
      <img srcset="${root}assets/fold-small.webp 640w, ${root}assets/fold-0.webp 1120w" sizes="(max-width: 740px) 90vw, 46vw" src="${root}assets/fold-0.webp" fetchpriority="auto" width="1120" height="1120" alt="">
      <canvas aria-hidden="true"></canvas>
    </div>
    <div class="control">
      <div class="deck"><button id="pause" class="pause" aria-label="${t.pause}"></button>
      <span class="fig" aria-live="polite">Fold 01</span><span class="track"><b></b></span><span>03</span>
      <button id="prev" aria-label="${t.back}">${arrow('left')}</button>
      <button id="next" aria-label="${t.next}">${arrow('right')}</button></div>
    </div>
   </div>
 </section>`
    const filterIds = { careFilter: 'website-care', supportFilter: 'customer-support' }
    const filters = (keys) =>
      `<div class="filters">${['all', ...keys].map((k, i) => `<button${filterIds[k] ? ` id="${filterIds[k]}"` : ''} data-filter="${k}" aria-pressed="${i === 0}">${k === 'seo' ? 'SEO' : t[k]}</button>`).join('')}</div>`
    const home = page === 'home'
    const front =
      home &&
      homeSections({
        t,
        d,
        root,
        link,
        arrow,
        btn,
        contact: businessContact,
        packages,
        examples,
        portfolioCount: portfolio.length, reach,
      })
    function gallery() {
      if (!home && page !== 'work') return ''
      const buttons = Object.entries(examples).map(
        ([key, category], i) =>
          `<button class="project" ${home ? 'aria-haspopup="dialog"' : `aria-controls="live-example" aria-pressed="${i === 0}"`} data-kind="${category}" data-demo="${key}">
          <div aria-hidden="true">${sampleArt(key)}</div>
          <strong>${t[key]}</strong>${home ? `<span>${t[key + 'Action']} ${arrow()}</span>` : ''}
        </button>`,
      )
      if (home) return front.gallery(buttons)
      return `<section id="projects" aria-labelledby="demos-title" class="tryout"><div class="wrap block">
      <div class="demo-heading"><h2 id="demos-title">${t.workTitle}</h2><p>${t.workIntro}</p></div>
      <div class="sample-selector">${buttons.join('')}
      <label class="demo-filter" title="${t.demoFilter}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 7h6m4 0h10M2 17h10m4 0h6"/><circle cx="10" cy="7" r="2"/><circle cx="14" cy="17" r="2"/></svg>
        <select aria-label="${t.demoFilter}">${['all', ...new Set(Object.values(examples))].map((key) => `<option value="${key}">${key === 'seo' ? 'SEO' : t[key]}</option>`).join('')}</select></label>
      </div>
      <div id="live-example" role="region" aria-label="${t.workTitle}"><noscript>${Object.keys(examples)
        .map(
          (key) =>
            `<p>${t[key + 'Sample']} <a class="under" href="${link('quote')}?add=${key}">${t[key]} · ${t.quote} ${arrow()}</a></p>`,
        )
        .join('')}</noscript></div>
      </div></section>`
    }
    const marketNote = `<div class="market-note"><button data-info>USD · ${t.info} ⓘ</button><small class="market-status"></small></div>`
    const price = (k, pageCount = 1) => {
      const unit = unitQuote(k, config, pageCount)
      return `<div class="cost" data-price="${k}">${
        unit.usd == null
          ? t.onRequest
          : `<strong>${unit.from ? t.from + ' ' : ''}${formatMoney(unit.usd, 'USD', lang)}</strong>
      <span class="reference"></span>`
      }<small>${t[unit.recurring ? 'monthly' : 'once']}${unit.taxable && unit.usd != null ? ' · ' + t.includes.replace('{tax}', config.taxBps / 100 + '%') : ''} <button data-info="${k}" aria-label="${t.info} · ${t[k]}">ⓘ</button></small></div>`
    }
    const scope = makeScope(lang, t)
    const shareData = (['services','pricing'].includes(page) || detail || local) && !demo
      ? sharing({ t, lang, scope, config, canonical, keys: local?.items || specialties[page]?.items }) : null
    const share = key => shareData?.button(key) || ''
    const guideTools = { lang, d, t, link, arrow, scope, share, root, price, c, contact:businessContact }
    const analytics = demo ? { settings: '', privacy: '', panel: '' } : analyticsCopy(lang, link('privacy'), c.privacyTitle)
    const client = clientPages({
      analytics,
      scope,
      t,
      c,
      price,
      link,
      arrow,
      root,
      contact: businessContact,
      words,
      home,
      provider: inquiryProvider(config.inquiry) || 'FormSubmit',
    })
    const items = (home ? ['web', 'shop', 'landing', 'seo'] : coreServices)
      .map(
        (k, i) =>
          `<details${page === 'home' ? '' : ' name="service"'}><summary>${home ? `<span class="service-preview art-${k}" aria-hidden="true"></span><small>${icon(k)} ${twoDigits(i + 1)}</small><span>${t[k]}</span>${arrow()}` : `<small>/ ${twoDigits(i + 1)}</small>${t[k]}<i></i>`}</summary><div class="service-body">${scope.overview(k)}<p>${k === 'seo' ? scope.w.seoWork : t[k + 'D']}</p>${price(k)}
          <div class="service-next"><a class="under" href="${link('quote')}?add=${k}">${t.quote} ${arrow()}</a>${guideLink(guideTools,k)}</div></div></details>`,
      )
      .join('')
    const serviceList = home
      ? `<section id="services" class="ruled dark"><div class="wrap block">${front.serviceIntro}<div class="offerings">${items}</div></div></section>`
      : `<section class="dark" id="services"><div class="wrap block"><div class="spread"><a class="under" href="#types">${t.compare} ${arrow('down')}</a>${btn('pricing', t.pricing, 'lime')}</div>${items}</div></section>`
    const quantity = (k) =>
      `<div class="qty" data-key="${k}"><button aria-label="${t.remove} ${t[k]}">−</button><input type="number" inputmode="numeric" min="0" max="99" value="0" aria-label="${t.quantity} ${t[k]}"><button aria-label="${t.add} ${t[k]}">+</button></div>`
    const coverage = `<label class="language-coverage">${t.languageScope}
      <select id="language-pages">${Array.from({ length: languageLimit + 1 }, (_, i) => `<option value="${i + 1}">${languagePageLabel(i + 1)}</option>`).join('')}</select></label>`
    const sections = [
      ['compare', standardSites],
      ['motionWeb', motionSites],
      ['webSystems', systemSites],
      ['addons', standardExtras],
      ['animationOptions', motionExtras],
      ['monthly', ['seo', ...standardCarePlans]],
      ['motionSupport', motionCarePlans],
    ]
    const rows = (keys, group = '') =>
      keys
        .map((k) => {
          const kind = monthly.includes(k) ? 'monthly' : 'once'
          const category = packages.includes(k) || k === 'web' ? 'compare' : extras.includes(k) ? 'addons' : ''
          const desc = t[k + 'D'] || t[category || kind]
          const focus = ['seo', 'audit', 'tracking', 'localeSeo', 'localProfile'].includes(k) ? 'seo'
            : ['supportSetup','supportSystem'].includes(k) ? 'supportFilter'
            : monthly.includes(k) ? 'careFilter' : ''
          const info = page === 'services'
            ? `<a class="package-link" href="${link('pricing')}#service-${k}">${scope.w.details} ${arrow()}</a>`
            : scope.render(k) || `<small>${desc}</small>`
          return `<div class="row" data-focus="${focus}" ${k === 'languages' ? 'id="languages"' : k === 'seo' ? 'id="monthly"' : ''} data-kind="${kind}" data-category="${category}" data-section="${group}"><div><h3 id="service-${k}">${t[k]}</h3>${info}${k === 'languages' ? coverage : ''}</div>${price(k)}
      ${page !== 'quote' ? `<div class="offer-actions">${share(k)}<a class="round" href="${link('quote')}?add=${k}" aria-label="${t.add} ${t[k]}">${arrow()}</a></div>` : quantity(k)}</div>`
        })
        .join('')
    const groupedRows = () =>
      sections.map(([name, keys]) =>
        `<section class="price-section" data-price-group="${name}"><h2>${icon(name === 'compare' ? 'web' : name)}${t[name]}</h2>${rows(keys, name)}</section>`
      ).join('')
    const categoryFilters = () =>
      filters(['compare', 'seo', 'careFilter', 'supportFilter', 'once', 'monthly', 'addons', 'motionWeb', 'animationOptions', 'motionSupport', 'webSystems'])
    const catalogueBar = `<div class="catalogue-bar" id="catalogue"><span>KitaFold / Eric</span>${share('all')}</div>`
    const types = page === 'services' && `<section class="wrap block site-types" id="types"><h2>${t.chooseSite}</h2>
      <a class="under compare-link" href="${link('pricing')}#compare-plans">${d.compare} ${arrow()}</a>
      ${catalogueBar}<p class="scope-note">${scope.w.policy}</p>${categoryFilters()}<div class="service-directory">${rows(['web'])}${sections.map(([group, keys]) => rows(keys, group)).join('')}</div>
      <p class="plan-note" data-plan-note>${t.careTerms}</p></section>`
    const listing =
      page === 'pricing'
        ? catalogueBar + comparePlans({ ...guideTools, packages: [...packages, 'web'], price }) +
          `<p class="scope-note">${scope.w.policy}</p>` +
          marketNote +
          categoryFilters() +
          rows(['web']) +
          groupedRows() +
          `<p class="plan-note" data-plan-note>${t.careTerms}</p>`
        : ''
    const pricing = `<section class="wrap block">${listing}</section>`
    const jumpLinks = (targets) =>
      `<div class="catalogue-jumps">${targets.map(([id, name]) =>
        `<a href="#${id}">${t[name]} ${arrow('down')}</a>`
      ).join('')}</div>`
    const siteChoices = [...packages, 'web', 'existing']
      .map((k) => {
        const title = k === 'web' ? t.customSite : k === 'existing' ? t.existingSite : t[k]
        return `<div class="site-choice">
        <label><input type="radio" id="pick-${k}" name="siteType" value="${k}"><span>${title}</span></label>
        ${scope.render(k) || `<p>${t[k + 'D']}</p>`}
        ${k === 'existing' ? '' : price(k)}
      </div>`
      })
      .join('')
    const siteQuantity = [...packages, 'web']
      .map(
        (k) => `<div class="site-count" hidden><span>${t[k]} · ${t.quantity}</span>${quantity(k)}</div>`,
      )
      .join('')
    const step = (n, label) => `<h2 class="step-title"><span>0${n}</span>${label}</h2>`
    const quote = (page === 'quote' ? planner(lang,t) + `<div class="wrap">${paymentExample(guideTools, config, price)}</div>` : '') +
      `<div class="wrap block calculator"><section class="build-steps">
      <div id="website-type">${step(1, t.chooseSite)}
        <p class="scope-note">${scope.w.policy} <a href="${link('pricing')}#compare-plans">${d.compare} ${arrow()}</a></p>
        ${marketNote}
        ${jumpLinks([['pick-motionSite', 'motionWeb'], ['pick-cmsSite', 'webSystems'], ['pick-supportSystem', 'supportSystem'], ['pick-existing', 'existingSite']])}
        <div class="site-grid" role="radiogroup" aria-label="${t.chooseSite}">${siteChoices}</div>
        ${siteQuantity}
        <button class="under proceed" data-step="extra-services" disabled>${t.nextStep} · ${t.chooseExtras} ${arrow('down')}</button>
      </div>
      <div id="extra-services">${step(2, t.chooseExtras)}
        ${jumpLinks([['service-supportSetup', 'supportSetup'], ['animation-options', 'animationOptions'], ['monthly-options', 'monthly'], ['motion-support', 'motionSupport']])}
        <fieldset class="extras-list" disabled aria-label="${t.chooseExtras}"><h3 class="extras-title">${icon('addons')}${t.once}</h3>${rows(standardExtras)}
        <h3 id="animation-options" class="extras-title">${icon('animationOptions')}${t.animationOptions}</h3>${rows(motionExtras)}
        <h3 id="monthly-options" class="extras-title">${icon('monthly')}${t.monthly}</h3>${rows(['seo'])}
        <p class="plan-note">${t.careTerms}</p>${rows(standardCarePlans)}
        <h3 id="motion-support" class="extras-title">${icon('motionSupport')}${t.motionSupport}</h3>${rows(motionCarePlans)}</fieldset>
        <button class="under proceed" data-step="brief" disabled>${t.nextStep} · ${t.briefTitle} ${arrow('down')}</button>
      </div>
      <div id="brief">${step(3, t.briefTitle)}
      <div class="kit-links" id="plan-brief" hidden><strong id="plan-summary"></strong><button type="button" class="under">${t.remove}</button></div>
      <form id="brief-form" method="post">
        <div class="brief-wide" data-via hidden>${words.code} <strong></strong> <button class="under" type="button">${t.remove}</button></div>
        <label>${t.customerName}<input id="customer" required autocomplete="name" maxlength="80" pattern=".*\\S.*"></label>
        <label>${t.replyTo}<input id="reply" required autocomplete="on" autocapitalize="off" spellcheck="false" maxlength="160"></label>
        <label class="brief-wide">${t.note}<textarea id="brief-note" rows="4" maxlength="600" placeholder="${t.briefHint}"></textarea></label>
        <input class="blank-field" tabindex="-1" aria-hidden="true" aria-label="Leave empty" autocomplete="off">
        <div class="brief-wide"><button type="submit" class="pill lime" id="review">${t.review} ${arrow()}</button>
        <small id="brief-error" role="status"></small>
        <small class="brief-privacy"><a href="${link('privacy')}">${c.privacyTitle} ↗</a></small></div>
      </form></div></section>
      <button class="jump pill lime" hidden></button>
      <aside><div class="spread"><h2>${t.estimate}</h2><button id="reset">${t.reset}</button></div>
        <div id="result" aria-live="polite"></div>
        <button class="pill lime" id="final">${t.review} ${arrow()}</button>
        <button id="send" type="button" disabled class="pill">${config.whatsapp ? icon('whatsapp') : ''}${t.send}${arrow()}</button>
        <small>${config.whatsapp ? t.manualBrief : config.inquiry || demo ? '' : t.chooser}</small>
        <div class="quote-actions">${['copy', 'pdf', 'print', 'save', 'history'].map(key =>
          `<button id="${key === 'save' ? 'save-quote' : key}">${icon(key)}<span>${t[key]}</span></button>`).join('')}</div>
        <textarea id="fallback" readonly hidden aria-label="${t.copy}"></textarea>
      </aside><pre id="print-quote"></pre></div>`
    const guide = page === 'home' || page === 'studio' ? growthGuide(lang, t, link, arrow) : ''
    const redesign = `<section id="about" class="wrap block" aria-labelledby="redesign">
      <div class="feature">
        <div class="feature-copy">
          <small class="guide-label">${t.concept}</small>
          <h2 id="redesign">${t.redesign}</h2><p>${t.redesignD}</p>
          <a class="pill lime" href="${link('quote')}?add=web">${t.quote} ${arrow()}</a>
        </div>
        <div class="comparison">
          <div class="compare-screen">
            <div class="mock-site modern" lang="en" aria-hidden="true">
              <div class="mock-nav"><b>Oak &amp; Field</b><i class="menu-lines"></i></div>
              <div class="mock-message">Custom<br>interiors.<small>Book a consultation ${arrow()}</small></div>
            </div>
            <div class="mock-site original" lang="en" aria-hidden="true">
              <div class="mock-nav"><b>Oak &amp; Field</b>Home　 Services　 About</div>
              <div class="mock-message">Welcome to<br>our website<small>Learn more</small></div>
              <div class="old-room"></div>
            </div>
            <div class="divider" aria-hidden="true"><i>‹　›</i></div>
            <input type="range" min="0" max="100" value="50" aria-labelledby="redesign">
          </div>
          <div class="compare-controls">
            <button data-split="100">${t.before}</button>
            <button data-split="50" aria-label="${t.before} / ${t.after}">↔</button>
            <button data-split="0">${t.after}</button>
          </div>
        </div>
      </div>
    </section>`
    const studioExamples =
      page === 'studio'
        ? `<section class="wrap block studio-examples">
      <h2>${t.workTitle}</h2>
      <div class="refs">${Object.keys(examples)
        .map(
          (key) => `<button class="project" data-demo="${key}" aria-haspopup="dialog">
        <div>${sampleArt(key)}</div><strong>${t[key]}</strong>${arrow()}</button>`,
        )
        .join('')}</div>
    </section>`
        : ''
    const chosenStyle = `<div id="chosen-style" hidden>
      <img width="100" height="68" alt=""><div><small>${d.style}</small><bdi></bdi></div>
      <button aria-label="${t.remove} · ${d.style}" type="button">×</button></div>`
    const intro =
      page === 'studio'
        ? profile
        : `<div class="wrap intro"><h1>${c[page + 'Title'] || t[page + 'Title']}</h1><p>${desc}</p>${['pricing', 'services'].includes(page) ? client.links : ''}</div>${page === 'quote' ? '<div class="wrap">' + chosenStyle + client.links + '</div>' : ''}`
    const markets = () => marketLinks(guideTools,page)
    const content = sector ? industryContent(guideTools,sector) : local ? renderMarket({ ...guideTools, root, words, price, marketNote, config, coverage }, local)
      : detail ? servicePage(guideTools, page, detail, words, price, marketNote) + markets()
      : connect ? connectionPanel({
      page, words, t, c, link, arrow, root,
      provider: (inquiryProvider(config.inquiry) || 'FormSubmit') + ' / WhatsApp',
    }) : {
      home: home
        ? front.hero +
          showDirectory(guideTools,true) +
          gallery() +
          comparison(guideTools) +
          redesign +
          serviceList +
          serviceLinks(guideTools) +
          ribbon(t.pricingTitle, arrow) +
          client.finder +
          toolkit(guideTools) +
          front.intro +
          selfCheck(guideTools) +
          quickFAQ(guideTools) +
          guide +
          markets() +
          ribbon('KitaFold', arrow, 'div')
        : '',
      work: directory
        ? portfolioSection({ labels: directory, t, arrow, root, d, link }) + gallery()
        : '',
      services: page === 'services'
        ? serviceGuide(guideTools, c.targets) + showDirectory(guideTools,true) + markets() + client.finder + selfCheck(guideTools) + serviceList + types
        : '',
      process: client.process,
      faq: client.faq,
      contact: client.contact,
      privacy: client.privacy,
      pricing: serviceLinks(guideTools) + pricing + markets(),
      quote,
      lab: page === 'lab' ? featurePage({ ...guideTools, root }) + showDirectory(guideTools,true) : '',
      studio:
        '<div class="wrap">' +
        client.links +
        '</div>' +
        siteCase(guideTools) +
        redesign +
        guide +
        studioExamples,
    }[page]
    const footer = `<footer class="dark" id="contact"><div class="wrap block">
    <div class="spread"><h2>${page === 'contact' ? t.quote : t.contact}</h2>${page === 'quote' ? btn('contact', c.contactTitle, 'lime') : btn('quote', t.project, 'lime')}</div>
    ${home ? `<div class="footer-direct"><a href="mailto:${businessContact.email}">${icon('mail')}${businessContact.email}</a><a href="https://wa.me/${businessContact.whatsapp}">${icon('whatsapp')}WhatsApp</a></div>` : ''}
    <div class="footer-links">${reach ? `<a href="${link('industries')}">${reach.view} ${arrow()}</a>` : `<a lang="en" href="${link('industries','en')}">Industry demos (EN) ${arrow()}</a>`}${clientRoutes.map((p) => `<a href="${link(p)}">${c[p + 'Title']}${arrow()}</a>`).join('')}${analytics.settings}</div>
    <div class="footer-links connect-footer">${['consultation','meeting','partners','join','referral'].map((key) => `<a href="${link(key)}">${words[key].title} ${arrow()}</a>`).join('')}</div>
    <div class="spread base">${logo}<a href="${guide ? '' : link('home')}#blog">${t.journal}</a><a href="#top">${t.top} ↑</a></div>
 </div></footer>${analytics.panel}`
    const offers = (
      sector ? sector.items : local ? (local.article ? [] : local.items) :
      detail ? specialties[page].items :
      ['pricing', 'quote', 'services'].includes(page)
        ? services
        : page === 'home'
          ? [...coreServices, 'business', 'shop', 'landing']
          : page === 'process'
            ? ['business']
            : page === 'faq'
              ? ['business', 'simplePage', 'pages']
              : []
    )
      .filter((k) => config.prices[k] != null && !demo)
      .map((k) => ({
        '@type': 'Offer',
        name: t[k],
        itemOffered: { '@type': 'Service', name: t[k], description: scope.description(k), provider: { '@id': domain + '#eric' } },
        priceCurrency: 'USD',
        price: (unitQuote(k, config).usd / 100).toFixed(2),
      }))
    const leadImage = home ? 'hero.webp' : directory ? 'thumbs/' + openingPrint.cover : null
    const meta = `${leadImage ? `<link rel="preload" as="image" fetchpriority="high" href="${root}assets/${leadImage}">` : ''}${searchMetadata({url,page,lang,title,desc,domain,canonical,offers,t,detail,demo,local,sector})}
 <link rel="canonical" href="${url}">
 ${(regional ? marketLanguages : langs)
   .concat('x-default')
   .map(
     (l) =>
       `<link rel="alternate" hreflang="${l}" href="${canonical(l === 'x-default' ? 'en' : l, page)}">`,
   )
   .join('\n')}`
    const data = {
      googleTag: hosted && !demo ? googleTag : '',
      lang,
      meta,
      root,
      page: sector ? 'industry' : local ? 'market' : page,
      opening: home ? homeOpening(t, lang, root) + `<script>${openingScript}</script>` : '',
      header: header + (demo ? `<div class="test-strip">${t.demo}</div>` : ''),
      content,
      footer,
      close: t.close,
      intro: home || directory || connect || detail || regional ? '' : intro,
      sculpture: (page==='quote' || reach && (sector || home || ['lab','services'].includes(page)) ? `<link rel="stylesheet" href="${root}reach.css">` : '') +
        (reach && (sector || home) ? `<script defer src="${root}experience.js"></script>` : '') +
        (local ? `<link rel="stylesheet" href="${root}markets.css">` : '') + (shareData
        ? `<link rel="stylesheet" href="${root}share.css"><script defer src="${root}share.js"></script>`
        : connect
        ? `<link rel="stylesheet" href="${root}connect.css"><script defer src="${root}connect.js"></script>`
        : directory
        ? `<link rel="stylesheet" href="${root}portfolio.css"><script defer src="${root}portfolio.js"></script>`
        : page === 'home'
          ? `<link rel="stylesheet" href="${root}home.css"><script defer src="${root}home.js"></script>`
          : page === 'lab'
            ? `<link rel="stylesheet" href="${root}features.css"><script defer src="${root}features.js"></script>`
            : page === 'studio'
              ? `<script defer src="${root}sculpture.js"></script>`
              : page === 'quote'
                ? `<script defer src="${root}quote.js"></script>`
                : ''),
      state: JSON.stringify({
        t,
        root,
        config,
        quote: link('quote'),
        share: shareData ? { words:shareData.words, items:shareData.items } : undefined,
        industry: reach && (sector || home) ? {w:reach, sectors} : undefined,
        quoteScopes: page === 'quote' ? scope.receipts() : undefined,
        lang,
        connect: connect ? { words, goal: c.goal, consultURL: canonical(lang, 'consultation') } : undefined,
        references:
          page === 'quote' ? portfolio.map(({ cover, name, url }) => ({
            cover, name, url: url.startsWith('#') ? canonical(lang, 'work') + url : url,
          })) : undefined,
      }),
    }
    save(
      dir + 'index.html',
      template.replace(/{{(\w+)}}/g, (_, key) => data[key]),
    )
    if (page === 'pricing' && shareData) {
      writeCards({
        sharing:shareData, template, data, domain, canonical, hosted, makeHeader, price, scope, t, config,
        analytics: analyticsCopy(lang, '../' + link('privacy'), c.privacyTitle), arrow,
        write(route, html) {
          const dir = path(lang, route)
          mkdirSync(dataDir + '/' + dir, {recursive:true})
          save(dir+'index.html', html)
        },
      })
    }
  }
save('market.json', JSON.stringify(config.market))
// Record substantive editorial revisions only. A currency refresh must not
// change the modification date of every page on the site.
const revised = new Set(['home', 'services', 'quote', 'web-design', 'ecommerce', 'seo'])
const entries = urls.map(({ url, page, lang }) => {
  const updated = industryRoutes.includes(page) || page==='quote' || page==='home' || (wordsFor(lang) && ['services','lab'].includes(page))
  const modified = page === 'work' ? '<lastmod>2026-12-29</lastmod>' : updated ? '<lastmod>2026-12-27</lastmod>' : revised.has(page) || marketRoutes.includes(page) || (page === 'pricing' && marketLanguages.includes(lang))
    ? `<lastmod>${published}</lastmod>` : ''
  return `<url><loc>${url}</loc>${modified}</url>`
})
save(
  'sitemap.xml',
  `<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`,
)
save('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + domain + 'sitemap.xml\n')
