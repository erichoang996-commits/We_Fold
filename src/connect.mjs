import { connectRoutes } from './connect-copy.mjs'

export function connectionPanel({ page, words, t, c, root, link, arrow, provider }) {
  const { title, intro, prompt } = words[page]
  const project = page === 'meeting' || page === 'consultation'
  const alternate = project ? ['consultation', 'meeting'] : ['partners', 'join', 'referral']
  const jump = key => `<a class="under" href="${link(key)}">${words[key].title} ${arrow()}</a>`
  const referrer = ['partners', 'referral'].includes(page)
  const code = `<div class="join-code" data-via hidden>${words.code} <strong></strong>
    <button type="button" class="under">${t.remove}</button></div>`
  const fields = `<label>${t.customerName}<input name="customer" autocomplete="name" required maxlength="80" pattern=".*\\S.*"></label>
    <label>${t.replyTo}<input name="reply" required maxlength="160" autocomplete="on" autocapitalize="off" spellcheck="false"></label>
    ${page === 'meeting' ? `<label>${t.date} · ${t.time} <small id="zone"></small>
      <input type="datetime-local" name="when" required aria-describedby="malaysia"></label>
      <output id="malaysia" aria-live="polite"></output>` : ''}
    ${page === 'consultation' ? `<label>${c.goal}<select name="goal">${c.targets.map((goal, i) =>
      `<option value="${i}">${goal}</option>`).join('')}<option value="">${t.customSite}</option></select></label>` : ''}
    <label>${words.details}<small>${prompt}</small><textarea name="details" maxlength="600" required rows="3"></textarea></label>
    ${page === 'join' ? `<label>${words.portfolio}<input name="portfolio" type="url" pattern="https?://.+" placeholder="https://" autocomplete="url" maxlength="280" required></label>` : ''}
    <input class="blank-field" name="extra" tabindex="-1" aria-hidden="true" aria-label="Leave empty" autocomplete="off">`
  return `<section class="wrap connect-layout">
    <div class="connect-heading">
      <div class="connect-author"><img src="${root}assets/eric-avatar.webp" alt="" width="42" height="42"> Eric / KitaFold <span>0${connectRoutes.indexOf(page)+1} — 05</span></div>
      <h1>${title}</h1><p>${intro}</p>
      <div class="connect-links">${alternate.filter(k => k !== page).map(jump).join('')}
      ${project ? `<a class="under" href="${link('quote')}">${t.quote} ${arrow()}</a>` : ''}</div>
      <svg viewBox="0 0 470 138" class="connect-art" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2">
        ${Array.from({length:26}, (_,i)=>`<ellipse cx="${98+i*11}" cy="69" rx="89" ry="32" transform="rotate(${33*Math.sin(i*.22+connectRoutes.indexOf(page))} ${98+i*11} 69)"/>`).join('')}
      </svg>
    </div>
    <form id="connect-form" method="post" autocomplete="on" data-route="${page}">
      ${project ? code : ''}
      <fieldset disabled>${fields}
      <button type="submit" class="pill ink">${words.review} ${arrow()}</button></fieldset>
      <div id="connect-review" hidden>
        <pre tabindex="-1"></pre>
        <label class="connect-consent"><input type="checkbox">
          <span>${words.permission.replace('{provider}',provider)}</span></label>
        <div class="connect-links"><button class="pill lime" type="button" data-deliver>${t.submitBrief} ${arrow()}</button>
        <button class="under" type="button" data-chat>${t.send} ${arrow()}</button>
        <button class="under" type="button" data-edit>${t.back}</button></div>
        <small>${t.manualBrief}</small>
      </div>
      <p id="connect-status" tabindex="-1" role="status"></p>
      ${referrer ? `<div class="connect-invite" hidden>
        <label>${words.invite}<input readonly></label>
        <button class="under" type="button">${words.copyLink}</button>
        <p>${intro}</p></div>` : ''}
      <a class="connect-privacy" href="${link('privacy')}">${c.privacyTitle} ↗</a>
      <noscript><a class="under" href="${link('contact')}">${c.contactTitle}</a></noscript>
    </form>
  </section>`
}
