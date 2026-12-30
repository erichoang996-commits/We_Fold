import { wordsFor, sectors, packagesBySector, routes } from './copy.mjs'

export function industryPage(lang, route) {
  const index = routes.indexOf(route)
  const w = wordsFor(lang)
  if (!w || index < 0) return
  const key = sectors[index-1]
  return { index, title:w.titles[index], desc:w.descriptions[index], key, items:packagesBySector[key] || [] }
}

export function directory({lang,link,arrow,root}, compact = false) {
  const w = wordsFor(lang)
  if (!w) return ''
  const cards = sectors.slice(0,3).map((key,i)=>`<a class="sector-tile" href="${link(routes[i+1])}" data-sector="${key}">
    <div>${compact ? `<img src="${root}assets/industries/${key}.svg" alt="" width="640" height="480" loading="lazy">` : ''}
    <span>0${i+1}</span></div>
    <h3>${w.names[i]} ${arrow()}</h3><p>${w.cards[i]}</p></a>`).join('')
  return `<section class="wrap kf-reach directory" id="industries">
    <div class="reach-line"><div><small>KitaFold / ${w.region}</small><h2>${w.ask}</h2></div>
    ${compact ? `<a class="pill ink" href="${link('industries')}">${w.preview} ${arrow()}</a>` : ''}</div>
    <div class="sector-grid">${cards}</div>
    <div class="other-sectors">${sectors.slice(3).map((key,i)=>`<a href="${compact ? link('industries') : ''}#${key}">${w.names[i+3]} ↗</a>`).join('')}</div>
  </section>`
}

export function comparison({lang,link,arrow}, full = false) {
  const w = wordsFor(lang)
  if (!w) return ''
  return `<section class="wrap kf-reach social-grid">
    <div><small>Facebook × Instagram</small><h2>${full ? w.pathway : w.social}</h2>
      ${full ? `<ol>${w.steps.map(s=>`<li>${s}</li>`).join('')}</ol>` : `<p>${w.descriptions[4]}</p>`}
      <a class="under" href="${link(full?'industries':'social-or-website')}">${full?w.preview:w.pathway} ${arrow()}</a></div>
    <table><thead><tr><th></th><th>Facebook / Instagram</th><th>${w.own}</th></tr></thead>
    <tbody>${w.rows.map(([topic,a,b])=>`<tr><th scope="row">${topic}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>
  </section>`
}

export function toolkit({lang,link,t,arrow}, full = false) {
  const w = wordsFor(lang)
  if (!w) return ''
  const sliders = [[w.visitors,1000,50000,100],[w.enquiries,5,100,1],[w.close,20,100,1],[w.order,500,50000,25]]
  return `<section id="potential" class="wrap kf-reach">
    <div class="potential">
      <div><small>${w.sample}</small><h2>${w.calculator}</h2></div>
      <div class="unit-select"><select aria-label="${t.currency}"><option>MYR</option><option>SGD</option><option>USD</option></select></div>
      <div>${sliders.map(([label,val,max,step],i)=>`<label>${label} <output></output>
        <input type="range" min="0" max="${max}" value="${val}" step="${step}" data-range="${i}"></label>`).join('')}</div>
      <div class="projection" aria-live="polite"><span>${w.leads}</span><b></b><span>${w.deals}</span><b></b><span>${w.income}</span><strong></strong><p>${w.disclaimer}</p></div>
    </div>
    <div class="kit-links">
      <a class="under" href="${link('quote')}">${w.quote} ${arrow()}</a>
      <a class="under" href="${link('services')}#self-check">${w.toolkit} ${arrow()}</a>
      ${full?'':`<a class="under" href="${link('social-or-website')}#audit">${w.audit} ${arrow()}</a>`}
    </div>
    ${full ? `<section id="audit"><h2>${w.audit}</h2><label>${w.paste}
      <textarea rows="5" maxlength="500000" autocomplete="off" spellcheck="false" placeholder="&lt;html&gt;…&lt;/html&gt;"></textarea></label>
      <button class="pill ink">${w.inspect} ${arrow()}</button><p>${w.limitations}</p><div role="status"></div></section>` : ''}
  </section>`
}

export function quickFAQ({lang,link,arrow,c}) {
  const w = wordsFor(lang)
  if (!w) return ''
  return `<section class="wrap kf-reach reach-faq"><h2>${w.faqs}</h2>
    ${w.questions.map((q,i)=>`<details><summary>${q}</summary><p>${w.answers[i]}</p></details>`).join('')}
    <div class="kit-links"><a href="${link('consultation')}" class="pill ink">${w.consult} ${arrow()}</a>
    <a class="under" href="${link('process')}">${c.processTitle} ${arrow()}</a></div></section>`
}

function studio({lang,t,link,arrow,root,contact}, sector) {
  const w = wordsFor(lang)
  const choices = list => list.map((name,i)=>`<option value="${i}">${name}</option>`).join('')
  return `<section class="wrap kf-reach studio-kit" data-industry="${sector}" id="try">
    <div class="kit-controls" id="brand-kit">
      <small>KitaFold / DEMO</small><h2>${w.customize}</h2>
      ${sector ? '' : `<label>${w.ask}<select id="pick-sector">${sectors.map((k,i)=>`<option id="${k}" value="${k}">${w.names[i]}</option>`).join('')}</select></label>`}
      <label>${w.brand}<input id="kit-name" maxlength="42" placeholder="Studio 08" autocomplete="off"></label>
      <label>${w.phone}<input type="tel" id="kit-phone" autocomplete="off" maxlength="25" placeholder="+60 / +65"></label>
      <label>${w.logo}<input type="file" id="kit-logo" accept="image/png,image/jpeg,image/webp"></label>
      <div class="kit-pair"><label>${w.accent}<input id="kit-color" type="color" value="#233b34"></label>
      <label>${w.style}<select id="kit-theme">${choices(w.styles)}</select></label></div>
      <p class="kit-warning" role="status"></p><p>${w.only}</p>
      <button id="kit-clear" class="under">${w.clear} ↺</button>
    </div>
    <div class="kit-run" id="run">
      <div class="kit-bar"><a class="edit-kit" href="#brand-kit">${w.customize} ↑</a><div><button data-screen="mobile" aria-pressed="false">${w.mobile}</button><button data-screen="wide" aria-pressed="true">${w.wide}</button></div></div>
      <div class="kit-viewport"><div class="kit-window" data-style="0">
        <div class="kit-head"><img hidden alt="" width="48" height="48"><bdi>Studio 08</bdi><span></span></div>
        <div class="kit-body">
          <div class="kit-art"><img alt="" src="${root}assets/industries/${sector || 'renovation'}.svg" width="640" height="480"><strong></strong></div>
          <form id="kit-demo" autocomplete="off"><h3></h3><div class="kit-fields"></div><div class="kit-cost"></div>
            <button class="kit-action">${w.summary} ↗</button>
            <div class="kit-receipt" role="status" hidden></div></form>
        </div>
      </div></div>
      <div class="kit-links"><a class="pill ink" id="kit-plan" href="${link('quote')}?industry=${sector || 'renovation'}">${w.quote} ${arrow()}</a>
      <a class="under" id="kit-discuss" target="_blank" rel="noopener noreferrer" href="https://wa.me/${contact.whatsapp}">${w.share} ${arrow()}</a></div>
    </div>
  </section>`
}

export function industryContent(tools,entry) {
  const {lang,link,t,price,scope,arrow,c} = tools
  const w = wordsFor(lang)
  const {index,title,desc,key,items} = entry
  const lead = `<section class="wrap kf-reach reach-lead"><small><a href="${link('home')}">KitaFold</a> / <a href="${link('industries')}">${w.view}</a> / ${w.region}</small>
    <h1>${title}</h1><p>${desc}</p>
    ${items.length?`<div class="kit-links"><a class="under" href="#run">${w.demo} ↓</a><a class="under" href="#plans-list">${w.scope} ↓</a></div>`:''}</section>`
  if (index===4) return lead+comparison(tools,true)+toolkit(tools,true)+directory(tools,true)+quickFAQ(tools)
  if (!index) return lead+directory(tools)+studio(tools,'')+comparison(tools)+toolkit(tools)+quickFAQ(tools)
  const faq = w.topics[index-1]
  return lead+studio(tools,key)+`<section class="wrap kf-reach industry-guide">
    ${[0,2,4].map(i=>`<article><h2>${faq[i]}</h2><p>${faq[i+1]}</p></article>`).join('')}
  </section><section class="wrap kf-reach offers" id="plans-list"><h2>${w.scope}</h2><p>${w.terms}</p>
    ${items.map(k=>`<article><div><h3>${t[k]}</h3>${scope.render(k)}</div>
    <div>${price(k)}<a class="under" href="${link('quote')}?add=${k}&amp;sector=${key}" data-estimate="${k}">${t.quote} ${arrow()}</a></div></article>`).join('')}
    <div class="kit-links"><a href="${link('industries')}">${w.more} ↗</a>
    <a href="${link('process')}">${c.processTitle} ↗</a>
    <a href="${link('malaysia')}">Malaysia ↗</a><a href="${link('singapore')}">Singapore ↗</a></div></section>`+quickFAQ(tools)
}
