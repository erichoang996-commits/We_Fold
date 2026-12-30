import { icon } from './icons.mjs'
// Render these blocks at build time. All quotes and currency controls use the main catalogue.
export function clientPages({ analytics, scope, t, c, price, link, arrow, root, contact, words, provider, home }) {
  const quick = (page, label, extra = '') =>
    `<a class="under" href="${link(page)}${extra}">${label}${arrow()}</a>`
  const select = (k) => quick('quote', t.quote, '?add=' + k)
  const email = `<a class="under" href="mailto:${contact.email}">${icon('mail')}${contact.email}</a>`
  const links = `<div class="journey-links">${['process', 'faq', 'contact'].map((p) => quick(p, c[p + 'Title'])).join('')}${quick('consultation', words.consultation.title)}</div>`
  const goals = ['business', 'shop', 'landing', 'seo']
  const finder = `<section class="finder wrap" id="find" aria-labelledby="goal-heading">
      <div><h2 id="goal-heading">${c.goal}</h2>
        <div class="goal-choices" role="group" aria-labelledby="goal-heading">
        ${goals.map((k, i) => `<button data-goal="${k}" aria-pressed="${i === 0}" aria-controls="goal-${k}">${icon(k === 'business' ? 'contact' : k)}${c.targets[i]}</button>`).join('')}</div>
      </div>
      ${home ? `<div class="goal-visual art-business" aria-hidden="true">
        ${['web', 'shop', 'lab', 'seo'].map(icon).join('')}
      </div>` : ''}
      <div class="goal-result dark" aria-live="polite">
        ${goals
          .map(
            (k, i) => `<div id="goal-${k}" data-suggestion="${k}" ${i ? 'hidden' : ''}>
         <h3>${t[k]}</h3>${scope.overview(k)}<p>${scope.feature(k)}</p>${price(k)}
         <div class="goal-actions"><a class="pill lime" href="${link('quote')}?add=${k}">${t.quote} ${arrow()}</a>
         ${quick('lab', t.tryIt, '#demo-' + k)}</div>
        </div>`,
          )
          .join('')}
      </div>
      ${home ? `<div class="goal-controls"><button aria-label="${t.back}">${arrow('left')}</button><button aria-label="${t.next}">${arrow('right')}</button></div>` : ''}
      <div class="existing-actions"><span>${t.existingSite}</span>${quick('quote', t.audit, '?add=audit')}${quick('pricing', c.careLink, '#monthly')}</div>
      </section>`
  const process = `<section class="wrap client-body steps-guide">
    <ol>${c.steps
      .map(
        ([heading, description], i) => `<li>
      <span>0${i + 1}</span><div><h2>${heading}</h2><p>${description}</p>
        ${[quick('contact', c.contactTitle), quick('quote', t.quote), quick('lab', t.view), quick('pricing', c.careLink, '#monthly')][i]}</div>
      </li>`,
      )
      .join('')}</ol>
      <div class="process-example dark"><small class="guide-label">${t.concept}</small>
      <h2>${t.business}</h2><p>${t.businessD}</p>${price('business')}
      <a class="pill lime" href="${link('quote')}?add=business">${t.quote}${arrow()}</a>
      </div></section>`
  const entries = [
    [c.existing[0], c.existing[1], quick('quote', t.audit, '?add=audit')],
    [c.questions[0], t.businessD, price('business') + select('business')],
    [
      c.questions[1],
      '',
      ['simplePage', 'pages']
        .map(
          (k) =>
            `<div class="faq-option"><div><h3>${t[k]}</h3><p>${t[k + 'D']}</p>${select(k)}</div>${price(k)}</div>`,
        )
        .join(''),
    ],
    [c.questions[2], t.languagesD, quick('pricing', t.pricing, '#languages')],
    [c.questions[3], c.steps[1][1], quick('quote', t.quote)],
    [c.questions[4], c.timing, quick('contact', c.contactTitle)],
    [c.questions[5], c.steps[3][1] + ' ' + t.careTerms, quick('pricing', c.careLink, '#monthly')],
  ]
  const faq = `<section class="wrap client-body answers">${entries
    .map(
      ([q, a, more], i) => `<details ${i === 0 ? 'open' : ''}>
    <summary>${q}<span aria-hidden="true"></span></summary><div>${a ? `<p>${a}</p>` : ''}${more}</div></details>`,
    )
    .join('')}</section>`
  const contactPage = `<section class="wrap client-body reach">
    <div class="reach-photo"><img src="${root}assets/eric.webp" width="1672" height="941" alt="" fetchpriority="high"><span>Eric <i>·</i> KitaFold</span></div>
    <div class="reach-info">
      <h2>${t.contact}</h2>
      <a class="pill lime" href="https://wa.me/${contact.whatsapp}" rel="noopener noreferrer" target="_blank">${icon('whatsapp')}WhatsApp</a>
      <p>+${contact.whatsapp.replace(/^(60)(11)(\d{4})(\d{4})$/, '$1 $2-$3 $4')}</p>${email}
      <div class="reach-quote">${quick('consultation', words.consultation.title)}${quick('meeting', words.meeting.title)}</div>
      <div class="reach-quote">${quick('quote', t.quote)}${quick('process', c.processTitle)}</div>
    </div></section>`
  const privacy = `<section class="wrap client-body data-notice">
     ${c.privacy.map(([label, body], i) => `<div><h2>${label}</h2><p>${body.replace('{provider}', provider)}</p></div>`).join('')}
     ${analytics.privacy}
     <div><h2>${words.code}</h2><p>${words.notice}</p></div>
     <div><h2>${c.contactTitle}</h2><div><p>${c.requests}</p>${email}</div></div></section>`
  return { finder, links, process, faq, contact: contactPage, privacy }
}
