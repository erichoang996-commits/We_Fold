import { checkCopy } from './check-copy.mjs'

// Send visitors to a relevant hands-on demo where possible. No automatic add-ons.
const topics = {
  lead: { service: 'audit' },
  search: { demo: 'seo' },
  speed: { service: 'audit' },
  contact: { service: 'maintenance' },
  price: { compare: true },
  ad: { demo: 'landing' },
  cart: { demo: 'shop' },
  local: { service: 'localProfile' },
  trust: { demo: 'corporate' },
  track: { service: 'tracking' },
}
export function selfCheck({ lang, d, t, link, arrow }) {
  const [intro, ...rows] = checkCopy[lang]
    .trim()
    .split('\n')
    .map((line) => line.split('|'))
  const [heading, hint, start, yes, no, next, plan, copy, download, message] = intro
  const ids = Object.keys(topics)
  if (
    intro.length !== 10 ||
    rows.length !== ids.length ||
    rows.some(([key, ...parts], i) => key !== ids[i] || parts.length !== 5 || parts[3] === parts[4]) ||
    [intro, ...rows].flat().some((part) => !part.trim() || /[<>"]/.test(part))
  ) {
    throw Error('Incomplete self-check text for ' + lang)
  }
  const showPlan = `<button type="button" class="view-plan" aria-haspopup="dialog">${plan} <span data-count>0</span> ${arrow()}</button>`
  const controls = `<div class="check-tools">${showPlan}<button type="button" data-clear>${t.reset}</button></div>`
  const issues = rows
    .map(([id, title, tip, question, positive, negative], i) => {
      const { service, demo } = topics[id]
      const related = demo
        ? `<a class="under try-demo" href="${link('lab')}#demo-${demo}">${t.lab} · ${t[demo + 'Action']} ${arrow()}</a>`
        : service
          ? `<a class="under" href="${link('pricing')}#service-${service}">${t[service]} · ${t.pricing} ${arrow()}</a>`
          : `<a class="under compare-link" href="${link('pricing')}#compare-plans">${d.compare} ${arrow()}</a>`
      return `<details class="issue" data-issue="${id}">
      <summary><span aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><strong>${title}</strong><i aria-hidden="true"></i></summary>
      <div class="issue-body">
        <small>${start}</small>
        <p class="issue-tip">${tip}</p>
        <p class="issue-question" id="ask-${id}">${question}</p>
        <div role="group" aria-labelledby="ask-${id}" class="issue-choices">
          <button type="button" data-answer="yes" aria-pressed="false" aria-controls="result-${id}">${yes}</button>
          <button type="button" data-answer="no" aria-pressed="false" aria-controls="result-${id}">${no}</button>
        </div>
        <div id="result-${id}" class="issue-result" aria-live="polite" aria-atomic="true">
          <div data-route="yes"><small><span>${yes} · </span>${next}</small><p>${positive}</p></div>
          <div data-route="no"><small><span>${no} · </span>${next}</small><p>${negative}</p></div>
        </div>
        <div class="issue-links">${controls}${related}</div>
      </div>
    </details>`
    })
    .join('')
  return `<section id="self-check" class="site-check wrap" aria-labelledby="check-heading">
    <div class="check-intro">
      <small>${d.check}</small>
      <h2 id="check-heading">${heading}</h2>
      <p>${hint}</p>
      ${controls}
    </div>
    <div class="issues">${issues}</div>
    <template id="plan-template">
      <div class="action-plan">
        <h2 id="title">${plan}</h2>
        <div class="plan-actions">
          <button class="pill lime" type="button" data-copy>${copy}</button>
          <button class="under" type="button" data-download>${download} ↓</button>
          <a class="under" target="_blank" rel="noopener noreferrer" data-discuss="${message}">WhatsApp · Eric ${arrow()}</a>
        </div>
        <textarea readonly hidden aria-label="${plan}"></textarea>
        <ol></ol>
      </div>
    </template>
  </section>`
}
