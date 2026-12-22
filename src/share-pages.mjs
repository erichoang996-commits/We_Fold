import { services, unitQuote, formatMoney, languageLimit, languagePageLabel } from '../pricing.mjs'
import { icon } from './icons.mjs'
import { searchMetadata } from './discovery.mjs'
import { shareCopy } from './share-copy.mjs'

// The same public snapshot drives the landing page, the social preview and the share sheet.
// Prices and customer data never travel in a URL. Additional languages have a page-count tier.
export function sharing({t, lang, scope, config, canonical, keys = services}) {
  const words = shareCopy(lang)
  const receipts = scope.receipts()
  const items = {}
  const slug = (key, pages) => key.replace(/[A-Z]/g, c => '-' + c.toLowerCase()) + (pages > 1 ? '-' + pages : '')
  const route = (key, pages) => 'pricing/' + slug(key, pages)
  const item = (key, pages = 1) => {
    const unit = unitQuote(key, config, pages)
    const price = unit.usd == null ? t.onRequest :
      (unit.from ? t.from + ' ' : '') + formatMoney(unit.usd, 'USD', lang)
    const period = t[unit.recurring ? 'monthly' : 'once'] +
      (unit.usd != null && unit.taxable ? ' · ' + t.includes.replace('{tax}',config.taxBps/100+'%') : '')
    const facts = key === 'languages' ? t.languageScope + ' ' + languagePageLabel(pages) : receipts[key]?.facts
    const layout = scope.w.layouts[key]?.layout.join(' · ')
    return { url: canonical(lang, route(key, pages)), price, period, facts, layout, summary: scope.feature(key) }
  }
  for (const key of keys) items[key] = item(key)
  if (items.languages)
    for (let pages = 2; pages <= languageLimit+1; pages++) items['languages-'+pages] = item('languages', pages)
  items.all = { url: canonical(lang,'pricing') + '#catalogue', summary: t.pricingIntro,
    facts: [t.compare, t.webSystems, 'SEO', t.careFilter].join(' · ') }
  const button = (key) => {
    if (config.demo || !items[key]) return ''
    const all = key === 'all'
    return `<button type="button" class="share-button${all ? ' share-catalogue' : ''}" data-share="${key}" aria-haspopup="dialog" aria-label="${all ? words.shareAll : words.share+' · '+t[key]}">${icon('share')}${all ? words.shareAll : words.share}</button>`
  }
  return { words, items, button, route }
}

// Generate standalone, fully readable HTML for messengers and browsers without JS.
// Keep these secondary views out of the sitemap and the main search index.
export function writeCards({ sharing, template, data, domain, canonical, hosted, makeHeader, price,
  scope, t, config, analytics, arrow, write }) {
  const { lang } = data
  const { words, items, route, button } = sharing
  const root = '../' + data.root
  const link = (page, locale = lang) => canonical(locale, page).replace(domain, root) + (hosted ? '' : 'index.html')
  for (const [id, item] of Object.entries(items)) {
    if (id === 'all') continue
    const [key, n] = id.split('-')
    const pages = Number(n || 1)
    const localized = locale => link(route(key, pages), locale)
    const quote = link('quote') + '?add=' + key + (key === 'languages' ? '&amp;langPages=' + pages : '')
    const title = [t[key], item.price, item.period, 'KitaFold · Eric'].join(' · ')
    const desc = [item.facts, item.summary, item.layout].filter(Boolean).join(' · ')
    const meta = searchMetadata({url:item.url,page:'offer',lang,title,desc,domain,canonical,offers:[],t,demo:false})
    const content = `<article class="offer-sheet wrap">
      <div class="offer-line"><a href="${link('pricing')}#catalogue">${arrow('left')} ${words.view}</a>${button(key)}</div>
      <div class="offer-main">
        <div class="offer-copy">
          <h1>${t[key]}</h1>
          ${scope.render(key, true) || `<p class="offer-detail">${item.summary}</p>`}
          ${scope.w.layouts[key] ? `<p class="offer-policy">${scope.w.policy}</p>` : ''}
        </div>
        <div class="offer-fee">
          <div class="offer-signer"><img src="${root}assets/k.svg" width="35" height="32" alt="">KitaFold <span>/ Eric</span></div>
          ${key === 'languages' ? `<p>${item.facts}</p>` : ''}
          ${price(key,pages)}
          <a class="pill lime" href="${quote}">${t.quote} ${arrow()}</a>
          <a class="offer-domain" href="${link('home')}">kitafold.com</a>
        </div>
      </div>
    </article>`
    const page = {
      ...data, root, page:'offer', intro:'', content,
      sculpture: data.sculpture.replaceAll(data.root, root),
      header:makeHeader(root,link,localized,canonical('en',route(key,pages)),quote),
      meta:meta+'\n <link rel="canonical" href="'+canonical(lang,'pricing')+'">',
      footer:`<div class="offer-foot wrap"><span>© KitaFold · Eric</span>${analytics.settings}</div>${analytics.panel}`,
      state:JSON.stringify({ root, lang, t, config, quote:link('quote'), share:{
        words, items:{ [key]: item }, pages,
      }}).replaceAll('<','\\u003c'),
    }
    write(route(key,pages), template.replace(/{{(\w+)}}/g, (_,name) => page[name]))
  }
}
