import en from './en.mjs'
import zh from './zh-Hans.mjs'
import ms from './ms.mjs'
import { calculate, formatMoney, unitQuote } from '../../pricing.mjs'
import { sampleArt } from '../showcase.mjs'

const editions = { en, 'zh-Hans': zh, ms }
export const marketLanguages = Object.keys(editions)
export const marketRoutes = Object.keys(en)
export const published = '2026-12-26'
const countries = {
  malaysia: { country: 'Malaysia', code: 'MY', currency: 'MYR' },
  singapore: { country: 'Singapore', code: 'SG', currency: 'SGD' },
}
const topics = {
  malaysia: ['corporate', 'business', 'landing', 'shop', 'seo', 'maintenance'],
  singapore: ['shop', 'business', 'bookingSystem', 'shop', 'seo', 'maintenance'],
  'malaysia/website-cost': ['landing', 'landing', 'business', 'shop', 'maintenance'],
  'malaysia/local-seo': ['seo', 'localProfile', 'seo', 'audit'],
  'malaysia/multilingual-website': ['corporate', 'business', 'languages', 'localeSeo'],
  'singapore/website-redesign': ['corporate', 'audit', 'business', 'cmsSite', 'maintenance'],
  'singapore/ecommerce-website': ['shop', 'catalog', 'shop', 'storeSystem', 'shopCare'],
  'singapore/seo-enquiries': ['seo', 'audit', 'tracking', 'seo'],
}
const labels = {
  en: {
    malaysia: 'Malaysia', singapore: 'Singapore', guides: 'Local guides', offers: 'Compare prices',
    check: 'Your project checklist', next: 'Keep reading', example: 'Five pages in two languages',
    bundle: 'Build this bilingual quote', extra: 'Second language · 5 pages', view: 'Show estimates in', index: 'On this page', case: 'How I built KitaFold',
  },
  'zh-Hans': {
    malaysia: '马来西亚', singapore: '新加坡', guides: '本地建站指南', offers: '比较服务价格',
    check: '项目准备清单', next: '接着读', example: '五页双语网站预算',
    bundle: '用这个双语方案报价', extra: '增加第二种语言 · 共 5 页', view: '参考货币切换为', index: '本页内容', case: '我如何搭建 KitaFold',
  },
  ms: {
    malaysia: 'Malaysia', singapore: 'Singapura', guides: 'Panduan tempatan', offers: 'Bandingkan harga',
    check: 'Senarai semak projek', next: 'Bacaan seterusnya', example: 'Lima halaman dalam dua bahasa',
    bundle: 'Kira sebut harga dua bahasa ini', extra: 'Bahasa kedua · 5 halaman', view: 'Lihat anggaran dalam', index: 'Kandungan', case: 'Cara saya membina KitaFold',
  },
}

export function marketPage(lang, page) {
  const entry = editions[lang]?.[page]
  if (!entry) return null
  const [hub, article] = page.split('/')
  const [scene, ...items] = topics[page]
  return { ...entry, ...countries[hub], hub, hubTitle: editions[lang][hub].title, article, scene, items, published }
}

const related = {
  'web-design': ['malaysia/website-cost', 'malaysia/multilingual-website', 'singapore/website-redesign'],
  ecommerce: ['singapore/ecommerce-website', 'malaysia/website-cost'],
  seo: ['malaysia/local-seo', 'singapore/seo-enquiries'],
  pricing: ['malaysia/website-cost', 'singapore/ecommerce-website'],
}

export function marketLinks({lang, link, arrow}, page) {
  if (!editions[lang]) return ''
  const routes = related[page] || Object.keys(countries)
  return `<section class="wrap region-links"><h2>${labels[lang].guides}</h2>
    ${routes.map(key => `<a href="${link(key)}">${editions[lang][key].title}${arrow()}</a>`).join('')}</section>`
}

// Illustrate a scope with the same inclusive rounding and deposit as a customer quote.
// Reading the breakdown must never change an existing quote.
function budget({lang, t, config, link, arrow}, w, toggle) {
  const bill = calculate({business:1, languages:1}, config, 5).groups[0]
  if (bill.usd == null) return `<a class="under" href="${link('contact')}">${t.onRequest} ${arrow()}</a>`
  const amount = (label, value) => `<div><dt>${label}</dt><dd>${formatMoney(value,'USD',lang)}
    <small data-reference-cents="${value}"></small></dd></div>`
  return `<div class="region-example"><h3>${w.example}</h3>${toggle}
    <dl>${amount(t.business, unitQuote('business',config).usd)}
    ${amount(w.extra, unitQuote('languages',config,5).usd)}
    ${amount(t.total, bill.usd)}
    ${amount(t.deposit, bill.deposit)}${amount(t.balance, bill.balance)}</dl>
    <small>${t.includes.replace('{tax}', config.taxBps/100+'%')}</small>
    <a class="under" data-estimate="business" href="${link('quote')}?add=business&amp;bundle=bilingual">${w.bundle} ${arrow()}</a></div>`
}

export function renderMarket(tools, local) {
  const {lang, link, arrow, root, t, scope, price, share, words, marketNote} = tools
  const {hub, code, currency, article, title, intro, sections, checks, scene, items} = local
  const w = labels[lang]
  const date = new Intl.DateTimeFormat(lang, {dateStyle:'long',timeZone:'UTC'}).format(new Date(published))
  const toggle = `<button type="button" hidden data-local-currency="${currency}">${w.view} ${currency}</button>`
  const jump = (target, text) => `<a class="under" href="#${target}">${text} ${arrow('down')}</a>`
  const listing = marketRoutes.filter(k => k.startsWith(hub+'/') && k !== hub+'/'+article)
  if (article) listing.push(hub)
  const book = `<a class="pill lime" href="${link('consultation')}">${words.consultation.title} ${arrow()}</a>`
  const rows = items.map(key => `<article class="row">
    <div><h3>${t[key]}</h3>${key === 'languages' ? tools.coverage : ''}${scope.render(key) || `<small>${t[key+'D']}</small>`}</div>
    ${price(key)}
    <div class="offer-actions">${share(key)}<a class="round" data-estimate="${key}" href="${link('quote')}?add=${key}"
      aria-label="${t.quote} · ${t[key]}">${arrow()}</a></div></article>`).join('')
  return `<div class="wrap region">
    <div class="service-path"><a href="${link('home')}">${t.home}</a> / <a href="${link('services')}">${t.services}</a> /
    ${article ? `<a href="${link(hub)}">${w[hub]}</a> / ${w.guides}` : w[hub]}</div>
    <section class="region-lead">
      <div><div class="region-by"><img alt="" width="26" height="19" src="${root}assets/flags/${code.toLowerCase()}.svg">
      ${w[hub]} · <a href="${link('studio')}">Eric / KitaFold</a> ${article ? `· <time datetime="${published}">${date}</time>` : ''}</div>
      <h1>${title}</h1><p>${intro}</p>
      <div class="journey-links"><a class="pill lime" href="#plans">${w.offers} ${arrow('down')}</a>
        ${article ? jump('read', w.index) : `<a class="under" href="${link('consultation')}">${words.consultation.title} ${arrow()}</a>`}</div></div>
      <a class="region-art" href="${link('work')}#demo-${scene}">${sampleArt(scene)}
        <span><b>DEMO</b>${t[scene+'Action']} ${arrow()}</span></a>
    </section>
    <div class="region-story" id="read">
      <aside class="region-index"><h2>${w.index}</h2>
        ${sections.map(([heading],i)=>`<a href="#part-${i+1}"><b>0${i+1}</b>${heading}</a>`).join('')}
        <a href="#brief"><b>04</b>${w.check}</a>
        <a href="#plans"><b>05</b>${w.offers}</a>
      </aside>
      <div class="region-body">
        ${sections.map(([heading,...copy],i)=>`<section id="part-${i+1}"><h2>${heading}</h2>
          ${copy.map(text=>`<p>${text}</p>`).join('')}
          ${i === 1 && article === 'website-cost' ? budget(tools,w,toggle) : ''}</section>`).join('')}
        <section id="brief" class="dark"><h2>${w.check}</h2>
          ${checks.map(text=>`<label><input type="checkbox"><span>${text}</span></label>`).join('')}
          <div class="journey-links">${book}<a class="under" href="${link('studio')}#kitafold">${w.case} ${arrow()}</a></div>
        </section>
      </div>
    </div>
    <section class="service-rates" id="plans">
      <h2>${w.offers}</h2>${toggle}${marketNote}${rows}
      <div class="journey-links"><a class="pill lime" href="${link('quote')}">${t.quote} ${arrow()}</a>
        <a class="under" href="${link('pricing')}">${t.pricingTitle} ${arrow()}</a></div>
    </section>
    <section class="region-links"><h2>${article ? w.next : w.guides}</h2>
      ${listing.map(k=>`<a href="${link(k)}">${editions[lang][k].title}${arrow()}</a>`).join('')}
    </section>
  </div>`
}
