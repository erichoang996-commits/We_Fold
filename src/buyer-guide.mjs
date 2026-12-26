import { buyerCopy } from './buyer-copy.mjs'
import { serviceCopy } from './service-copy.mjs'
import { icon } from './icons.mjs'
import { unitQuote, formatMoney } from '../pricing.mjs'

export function guideLink({ lang, link, arrow }, key) {
  const page = { web: 'web-design', landing: 'web-design', shop: 'ecommerce', seo: 'seo' }[key]
  if (!page) return ''
  return `<a class="under" data-guide="${page}" href="${link(page)}#guide">${buyerCopy[lang][page][0]} ${arrow()}</a>`
}

// Keep the questions, examples and destinations readable without JavaScript.
export function serviceGuide({ lang, t, link, arrow, scope }, targets) {
  const topics = [['web-design', 'web', 0], ['ecommerce', 'shop', 1], ['seo', 'seo', 3]]
  return `<div class="wrap topic-index">
    ${topics.map(([page, symbol, i]) => `<a class="topic-entry" data-guide="${page}" href="${link(page)}#guide">
      <span>${icon(symbol)}${targets[i]}</span>
      <h2>${buyerCopy[lang][page][0]}</h2>
      <span>${serviceCopy[lang][page].title} ${arrow()}</span>
    </a>`).join('')}
    <div class="topic-more">
      <a class="under" href="#types">${t.chooseSite} ${arrow('down')}</a>
      <a class="under" href="${link('pricing')}#website-care">${scope.w.care} ${arrow()}</a>
      <a class="under" href="${link('pricing')}#customer-support">${scope.w.support} ${arrow()}</a>
    </div></div>`
}

export function buyingGuide({ lang, t, link, arrow, scope }, page, price) {
  const [question, ...examples] = buyerCopy[lang][page]
  const keys = {
    'web-design': ['landing', 'business', 'motionSite'],
    ecommerce: ['catalog', 'shop', 'storeSystem'],
    seo: ['seo', 'seo', 'seo'],
  }[page]
  const select = key => `<a class="under" href="${link('quote')}?add=${key}" data-estimate="${key}"
    aria-label="${t.quote} · ${t[key]}">${t.quote} ${arrow()}</a>`
  const seo = page === 'seo'
  const example = (text, index) => {
    const key = keys[index]
    return `<li><span class="guide-index">0${index+1}</span>
      ${seo ? '' : `<h3>${t[key]}</h3>${scope.overview(key)}`}
      <p>${text}</p>
      ${seo ? '' : `<div class="guide-rate">${price(key)}${select(key)}</div>`}
    </li>`
  }
  return `<section id="guide" class="buying-guide">
    <h2>${question}</h2>
    <ol>${examples.map(example).join('')}</ol>
    ${seo ? `<div class="guide-plan"><div><h3>${t.seo}</h3>${scope.overview('seo')}</div>${price('seo')}${select('seo')}</div>` : ''}
  </section>`
}

// A separate illustration, never inserted into the visitor's draft or their receipt.
export function paymentExample({ lang, t, link, arrow, scope }, config, price) {
  const unit = unitQuote('business', config)
  if (unit.usd == null) return ''
  const part = key => `<div><dt>${t[key]}</dt><dd>${unit.from ? t.from + ' ' : ''}${formatMoney(unit[key], 'USD', lang)}
    <small data-reference-cents="${unit[key]}"></small></dd></div>`
  return `<details class="payment-example">
    <summary>${buyerCopy[lang].payment}</summary>
    <div><div><h3>${t.business}</h3>${scope.overview('business')}${price('business')}</div>
      <dl>${part('deposit')}${part('balance')}</dl>
      <a class="under" href="${link('web-design')}#guide">${buyerCopy[lang]['web-design'][0]} ${arrow()}</a>
    </div>
  </details>`
}
