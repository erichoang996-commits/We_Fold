import { mkdirSync, copyFileSync, writeFileSync, readFileSync } from 'node:fs'
import { copy, locales } from './src/text.mjs'
import { cover, works } from './src/gallery.mjs'
import { load } from './tools/finance.mjs'
import { services, monthly } from './pricing.mjs'
const { output: config } = load()
const template = readFileSync('index.html', 'utf8')
const pages = ['home', 'work', 'services', 'lab', 'pricing', 'studio', 'quote']
const langs = Object.keys(locales)
const domain = 'https://kitafold.com/'
const urls = []
const path = (lang, page) => (lang === 'en' ? '' : lang + '/') + (page === 'home' ? '' : page + '/')
const canonical = (lang, page) => domain + path(lang, page)
const arrow = (dir = 'up') =>
  `<svg class="arrow ${dir}" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 20 20 4M4 4h16v16"/></svg>`
const indexes = (i) => String(i + 1).padStart(2, '0')
const save = (file, html) => writeFileSync('dist/' + file, html)
mkdirSync('dist/assets', { recursive: true })
for (const file of ['style.css', 'sculpture.js']) copyFileSync(file, 'dist/' + file)
for (const file of [
  'LICENSE',
  'k.svg',
  'poster.webp',
  'inter-latin-wght-normal.woff2',
  'fold.mp4',
  'mobile.mp4',
  'fold-small.webp',
  'anim0.mp4',
  'anim1.mp4',
  'anim2.mp4',
  'architecture.webp',
  'calendar.webp',
  'drawing.webp',
  'people.webp',
  'studio.webp',
  ...[0, 1, 2].map((i) => 'fold-' + i + '.webp'),
])
  copyFileSync('assets/' + file, 'dist/assets/' + file)
save(
  'site.js',
  ['pricing.mjs', 'src/gallery.mjs', 'src/motion.js', 'site.js']
    .map((f) => readFileSync(f, 'utf8').replaceAll('export ', ''))
    .join('\n'),
)
for (const lang of langs)
  for (const page of pages) {
    const dir = path(lang, page),
      root = '../'.repeat(dir.split('/').length - 1) || './'
    const t = copy[lang]
    const url = canonical(lang, page)
    const link = (p, locale = lang) => root + path(locale, p) + 'index.html'
    const btn = (p, label = t[p], type = 'ink', dir = 'up') =>
      `<a class="pill ${type}" href="${link(p)}">${label} ${arrow(dir)}</a>`
    const title = t[page + 'Title'] + (page === 'studio' ? '' : ' — KitaFold')
    const desc = t[page === 'home' ? 'intro' : page + 'Intro']
    urls.push(url)
    mkdirSync('dist/' + dir, { recursive: true })
    const logo = `<a href="${link('home')}" class="logo"><img src="${root}assets/k.svg" width="38" height="34" alt="">KitaFold</a>`
    const header = `<header class="wrap">${logo}
    <nav id="nav">${pages
      .slice(1, -1)
      .map((p) => `<a href="${link(p)}" ${p === page ? 'aria-current="page"' : ''}>${t[p]}</a>`)
      .join('')}</nav>
    <div class="actions"><details class="langs"><summary aria-label="${lang.slice(0, 2).toUpperCase()} · ${locales[lang]}"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.55"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.2" ry="10"/><path d="M2 12h20"/></svg>${lang.slice(0, 2).toUpperCase()}<i></i></summary>
    <div>${langs.map((l) => `<a lang="${l}" href="${link(page, l)}">${locales[l]} ${l === lang ? '✓' : ''}</a>`).join('')}</div></details>
    ${btn('quote', t.talk)}<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="${t.menu}"><b></b><b></b></button></div>
 </header>`
    const hero = `<section class="wrap hero">
    <div class="hero-copy">
      <h1><span>${t.design}</span> <span>${t.unfold}</span></h1>
      <p>${t.intro}</p>
      <div class="cta">${btn('quote', t.quote, 'lime')}<a class="under" href="#projects">${t.view} ${arrow('down')}</a></div>
    </div>
    <div class="stage">
      <img srcset="${root}assets/fold-small.webp 640w, ${root}assets/fold-0.webp 1120w" sizes="(max-width: 740px) 90vw, 46vw" src="${root}assets/fold-0.webp" fetchpriority="high" width="1120" height="1120" alt="">
      <canvas aria-hidden="true"></canvas>
    </div>
    <div class="control"><a class="scroll" href="#projects"><em></em>${t.scroll}</a>
      <div class="deck"><button id="pause" class="pause" aria-label="${t.pause}"></button>
      <span class="fig" aria-live="polite">Fold 01</span><span class="track"><b></b></span><span>03</span>
      <button id="prev" aria-label="${t.back}">${arrow('left')}</button>
      <button id="next" aria-label="${t.next}">${arrow('right')}</button></div>
    </div>
 </section>`
    const filters = (keys) =>
      `<div class="filters">${['all', ...keys].map((k, i) => `<button data-filter="${k}" aria-pressed="${i === 0}">${t[k]}</button>`).join('')}</div>`
    const gallery = `<section id="projects" class="${page === 'home' ? 'dark' : ''}"><div class="wrap block">
    ${page === 'home' ? `<h2>${t.workTitle}<sup>(04)</sup></h2>` : filters(['motion', 'identity', 'product'])}
    <div class="works">${Object.entries(works)
      .map(
        ([key, category]) => `<button class="project" data-kind="${category}" data-demo="${key}">
    <div aria-hidden="true">${cover(key, t, root)}</div>
    <strong>${t[key]} ${arrow()}</strong><span>${t[category]}</span></button>`,
      )
      .join('')}</div>
    ${page === 'home' ? `<div class="all-work">${btn('work', t.allWork, 'outline')}</div>` : ''}
 </div></section>`
    const items = services
      .map(
        (k, i) =>
          `<details${page === 'home' ? '' : ' name="service"'}><summary><small>/ ${indexes(i)}</small>${t[k]}<i></i></summary><div><p>${t[k + 'D']}</p><a class="under" href="${link('quote')}?add=${k}">${t.quote} ${arrow()}</a></div></details>`,
      )
      .join('')
    const serviceList = `<section class="${page === 'home' ? '' : 'dark'}" id="services"><div class="wrap block"><div class="spread"><h2>${t.servicesTitle}</h2>${btn('pricing', t.pricing, 'lime')}</div>${items}</div></section>`
    const rows = services
      .map((k) => {
        const kind = monthly.includes(k) ? 'monthly' : 'once'
        const price = config.prices[k]
        return `<div class="row" data-kind="${kind}"><div><h3>${t[k]}</h3><small>${t[k + 'D']}</small></div><div>${price ? 'USD ' + (price / 100).toFixed(2) : t.onRequest}<small>${t[kind]}</small></div>
   ${page === 'pricing' ? `<a class="round" href="${link('quote')}?add=${k}" aria-label="${t.add} ${t[k]}">${arrow()}</a>` : `<div class="qty" data-key="${k}"><button aria-label="${t.remove} ${t[k]}">−</button><input type="number" inputmode="numeric" min="0" max="99" value="0" aria-label="${t.quantity} ${t[k]}"><button aria-label="${t.add} ${t[k]}">+</button></div>`}</div>`
      })
      .join('')
    const pricing = `<section class="wrap block">${filters(['once', 'monthly'])}${rows}</section>`
    const quote = `<div class="wrap block calculator"><section>${filters(['once', 'monthly'])}${rows}</section>
   <button class="jump pill lime" hidden></button><aside><div class="spread"><h2>${t.estimate}</h2><button id="reset">${t.reset}</button></div>
     <div id="result" aria-live="polite"></div><label>${t.note}<textarea rows="3" maxlength="600"></textarea></label>
     <a id="send" target="_blank" rel="noopener noreferrer" class="pill lime">${t.send}${arrow()}</a>
     ${config.whatsapp ? '' : `<small>${t.chooser}</small>`}
     <div class="spread"><button id="copy">${t.copy}</button><button id="print">${t.print}</button></div>
     <textarea id="fallback" readonly hidden aria-label="${t.copy}"></textarea>
   </aside></div>`
    const lab = `<section class="wrap block demos">${['poster', 'planner', 'book', 'kinetic'].map((key, i) => `<div><div aria-hidden="true">${cover(key, t, root)}</div><div><small>/ ${indexes(i)}</small><h2>${t[key]}</h2><p>${t[key + 'D']}</p><button class="pill ink" data-demo="${key}">${t.tryIt}${arrow()}</button></div></div>`).join('')}</section>`
    const notes = `<div class="wrap block" id="blog"><h2>${t.journal}</h2>${['loop', 'neon'].map((k) => `<button class="journal" data-demo="${k}">${t[k]}${arrow()}</button>`).join('')}</div>`
    const studio = `<section id="about" class="wrap block"><div class="feature"> <video muted playsinline loop preload="none" poster="${root}assets/poster.webp" src="${root}assets/fold.mp4"></video><div><h2>${t.film}</h2><p>${t.filmD}</p><button class="pill lime" data-demo="film">${t.tryIt}${arrow()}</button></div><button id="play" class="pause stopped" aria-label="${t.play}"></button></div></section>`
    const refs = `<section class="wrap block"><h3>${t.refs}</h3><div class="refs">${['architecture', 'calendar', 'drawing', 'people', 'studio'].map((k, i) => `<button data-demo="${k}" aria-label="${t.refs} ${i + 1}"><img src="${root}assets/${k}.webp" loading="lazy" alt=""></button>`).join('')}</div></section>`
    const intro = `<div class="wrap intro"><h1>${t[page + 'Title']}</h1><p>${desc}</p></div>`
    const content = {
      home: hero + gallery + serviceList + studio + notes,
      work: gallery,
      services: serviceList,
      pricing,
      quote,
      lab,
      studio: studio + notes + refs,
    }[page]
    const footer = `<footer class="dark" id="contact"><div class="wrap block">
    <div class="spread"><h2>${t.contact}</h2>${btn(page === 'quote' ? 'work' : 'quote', page === 'quote' ? t.view : t.project, 'lime')}</div>
    <div class="spread base">${logo}<a href="${link('studio')}#blog">${t.journal}</a><a href="#top">${t.top} ↑</a></div>
 </div></footer>`
    const meta = `<title>${title.replaceAll('&', '&amp;')}</title>
 <meta name="description" content="${desc}">
 <link rel="canonical" href="${url}">
 ${langs
   .concat('x-default')
   .map(
     (l) =>
       `<link rel="alternate" hreflang="${l}" href="${canonical(l === 'x-default' ? 'en' : l, page)}">`,
   )
   .join('\n')}
 <meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
 <meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:image" content="${domain}assets/fold-0.webp">
 <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': page === 'work' ? 'CollectionPage' : page === 'studio' ? 'AboutPage' : 'WebPage', name: title, inLanguage: lang, url, description: desc, isPartOf: { '@type': 'WebSite', name: 'KitaFold', url: domain } })}</script>`
    const data = {
      lang,
      meta,
      root,
      page,
      header,
      content,
      footer,
      close: t.close,
      intro: page === 'home' ? '' : intro,
      sculpture: page === 'home' ? `<script defer src="${root}sculpture.js"></script>` : '',
      state: JSON.stringify({ t, root, config, quote: link('quote'), lang }),
    }
    save(
      dir + 'index.html',
      template.replace(/{{(\w+)}}/g, (_, key) => data[key]),
    )
  }
save(
  'sitemap.xml',
  `<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `<url><loc>${url}</loc></url>`).join('')}</urlset>`,
)
save('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + domain + 'sitemap.xml\n')
