import { packages, systemSites, motionCarePlans } from '../pricing.mjs'
import { packageCopy } from './package-copy.mjs'

// Units per website (or core screens for software), feedback rounds, optional services.
export const deliverables = {
  landing: [1, 1, 'tracking', 'languages'],
  personal: [1, 1, 'scheduling', 'languages'],
  portfolio: [3, 1, 'projectGallery', 'imageReveal'],
  business: [5, 2, 'tracking', 'seo'],
  corporate: [3, 1, 'languages', 'pages'],
  catalog: [3, 1, 'productBatch', 'languages'],
  shop: [4, 1, 'productBatch', 'shopCare'],
  industry: [4, 1, 'scheduling', 'features'],
  motionSite: [5, 2, 'brandIntro', 'motionCare'],
  interactiveSite: [8, 3, 'logoMotion', 'interactiveCare'],
  premiumSite: [12, 3, 'soundEffects', 'premiumCare'],
  immersiveSite: [5, 2, 'soundEffects', 'immersiveCare'],
  cmsSite: [4, 2, 'languages', 'standardCare'],
  memberSite: [5, 2, 'features', 'standardCare'],
  bookingSystem: [5, 2, 'tracking', 'features'],
  storeSystem: [6, 2, 'productBatch', 'shopCare'],
  crmSystem: [4, 2, 'languages', 'features'],
  saasPlatform: [5, 2, 'languages', 'features'],
  supportSystem: [5, 2, 'languages', 'features'],
  web: [5, 2, 'features', 'seo'],
}
const capped = ['motionSite', 'interactiveSite', 'premiumSite']
// Minutes per month and maximum business days to the first reply, per website.
export const careLimits = {
  maintenance: [30, 3],
  standardCare: [90, 2],
  shopCare: [180, 1],
  motionCare: [45, 3],
  interactiveCare: [90, 2],
  premiumCare: [150, 2],
  immersiveCare: [240, 1],
}
const careCopy = { maintenance:'basicWork', standardCare:'standardWork', shopCare:'shopWork' }
const value = (pattern, n) => pattern.replace('#', String(n))
const facts = (items) => `<ul class="scope-facts">${items.map(i=>`<li>${i}</li>`).join('')}</ul>`

export function makeScope(lang, t) {
  const w = packageCopy(lang)
  const data = {}
  for (const key of [...packages, 'web']) {
    const [count, rounds, ...extras] = deliverables[key]
    const { layout, features } = w.layouts[key]
    if (layout.length !== count) throw Error('Incorrect layout size for ' + lang + '/' + key)
    const software = systemSites.includes(key)
    const units = software ? w.screens : count === 1 ? w.page : capped.includes(key) ? w.upTo : w.pages
    const items = [value(units, count), w.language, value(rounds === 1 ? w.revision : w.revisions, rounds)]
    data[key] = {
      count, items, features: features || t[key+'D'],
      heading: software ? w.views : count === 1 ? w.sections : w.structure,
      layout, extras,
      note: ['shop','storeSystem'].includes(key) ? w.storeNote : key === 'supportSystem' ? w.supportNote : '',
    }
  }
  data.seo = {
    items: [w.site, w.market, value(w.keywords,10), value(w.upTo,3), w.report],
    features: w.seoWork, note: w.seoTerms,
  }
  for (const [k, [minutes, days]] of Object.entries(careLimits)) {
    data[k] = {
      items: [value(w.minutes, minutes),value(days===1 ? w.firstDay : w.firstDays,days)],
      features: w[careCopy[k]] || t[k+'D'],
      note: [w.careNote, t.careTerms, motionCarePlans.includes(k) ? w.motionNote : ''].filter(Boolean).join(' '),
    }
  }
  data.supportSetup = { items: [w.site,w.language], features: w.supportSetupD, note: w.supportNote }

  const overview = k => data[k] ? facts(data[k].items) : ''
  function render(k, expanded = false) {
    const plan = data[k]
    if (!plan) return ''
    const { heading, layout, extras, features, note } = plan
    const examples = layout ? `<dt>${heading}</dt><dd>${layout.join(' · ')}</dd>` : ''
    const options = extras ? `<dt>${w.optional}</dt><dd>${extras.map(x => t[x]).join(' · ')}</dd>` : ''
    const terms = note ? `<dt>${w.terms}</dt><dd>${note}</dd>` : ''
    const body = layout
      ? `<dl class="scope-breakdown">${examples}${terms}${options}</dl>`
      : `<div class="scope-breakdown">${note}</div>`
    const more = expanded ? body : `<details class="scope-more"><summary>${layout ? w.details : w.terms}</summary>${body}</details>`
    return `<div class="package-info" data-package="${k}">${overview(k)}<div class="scope-work">${features}</div>${more}</div>`
  }
  const receipts = () => Object.fromEntries(Object.entries(data).map(([k,plan])=>[k,{
    count: plan.count, facts: plan.items.join(' · '), features: plan.features,
  }]))
  const feature = k => data[k]?.features || t[k+'D']
  const description = k => data[k] ? [...data[k].items, feature(k)].join(' · ') : t[k+'D']
  return { w, render, overview, receipts, feature, description }
}
