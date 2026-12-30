import { icon } from './icons.mjs'
// Repeated lettering is decorative. Only the first label is a heading.
export function ribbon(label, arrow, heading = 'h2') {
  const letters = (hidden) => `<span${hidden ? ' aria-hidden="true"' : ''}>${label} ${arrow()}</span>`
  const pair = letters(true) + letters(true)
  return `<div class="ribbon"><${heading}>${letters(false)}${letters(true)}${pair}</${heading}><div aria-hidden="true">${pair + pair}</div></div>`
}

export function homeSections({
  lang, t,
  d,
  root,
  link,
  arrow,
  btn,
  contact,
  packages,
  portfolio, labels, reach,
}) {
  const number = (n) => String(n).padStart(2, '0')
  const wa = `https://wa.me/${contact.whatsapp}`
  const phone = '+' + contact.whatsapp.replace(/^(60)(11)(\d{4})(\d{4})$/, '$1 $2-$3 $4')
  const diagonal = `<svg viewBox="0 0 100 100" aria-hidden="true" class="diagonal"><path d="M6 79 57 28H14V6H94V86H72V43L21 94Z"/></svg>`
  const audio = lang.startsWith('zh') ? 'zh' : 'en'
  const count = portfolio.length
  const [sound, prompt] = soundLabels[lang] || soundLabels.en
  const tour = lang === 'zh-Hans' ? `看全部 ${count} 项作品` : audio === 'zh' ? `看全部 ${count} 項作品`
    : lang === 'en' ? `Watch all ${count} projects` : t.play + ' · ' + t.work
  const openingLabel = lang === 'zh-Hans' ? '开场动画' : audio === 'zh' ? '開場動畫' : lang === 'en' ? 'Studio intro' : t.services
  const hero = `<section class="hero ruled" aria-labelledby="welcome">
      <div class="hero-scene" aria-hidden="true"><img src="${root}assets/hero.webp" width="621" height="621" alt="" fetchpriority="high"></div>
      <div class="hero-copy">
        <h1 class="hero-title" lang="en"><a class="about-link" href="${link('studio')}" aria-label="Hi, I’m Eric. · ${t.moreAbout}">
          <span id="welcome">Hi, I’m Eric.</span>${arrow()}
        </a>
        <span class="hero-display">
          <span>I build <span>websites</span></span>
          <span>${diagonal} <span>that win <b>clients.</b></span></span>
        </span></h1>
        <div class="hero-offer">
          <p>${d.pitch}</p>
          <div class="hero-actions">
            ${btn('quote', t.quote, 'lime')}
            <a class="under" href="${wa}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}WhatsApp</a>
          </div>
        </div>
        <div class="hero-links">
          <a href="${link('pricing')}#compare-plans"><b>${icon('compare')}${number(packages.length)}</b>${d.compare}</a>
          <a href="${link('work')}"><b>${icon('work')}${number(portfolio.length)}</b>${t.work}</a>
          ${reach?`<a href="#industries"><b>${icon('lab')}12</b>${reach.view}</a>`:`<a href="${link('lab')}"><b>${icon('lab')}05</b>${t.lab}</a>`}
        </div>
      </div>
      <button class="watch" id="showreel" aria-haspopup="dialog" aria-label="${tour} · 00:48">
        <svg aria-hidden="true" viewBox="0 0 120 120"><defs><path id="orbit" d="M60 60m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0"/></defs>
          <text><textPath href="#orbit" textLength="296" lengthAdjust="spacing">PLAY SHOWREEL • 00:48 • PLAY SHOWREEL • 00:48 •</textPath></text></svg>
        <span></span>
      </button>
      <div class="hero-foot">
        <div class="hero-contact">
          <a href="mailto:${contact.email}">${contact.email}</a>
          <a href="${wa}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +${contact.whatsapp}">${phone}</a>
        </div>
        <a class="scroll" href="#projects" aria-label="${t.scroll} · ${t.work}">${t.scroll} ${arrow('down')}</a>
      </div>
    </section>
    <div class="hello">
      <a href="${wa}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp · Eric">
        <picture><img src="${root}assets/eric-avatar.webp" loading="lazy" width="98" height="126" alt=""></picture><span lang="en">Hello!</span>
      </a>
      <button aria-label="${t.close}">×</button>
    </div>
    <a href="#top" class="to-top" aria-label="${t.top}">${arrow()}</a>`

  const intro = `<section class="identity"><div class="wrap block">
      <div class="portraits" aria-hidden="true">
        <div class="print proof"></div>
        <img loading="lazy" src="${root}assets/eric-small.webp" alt="" width="760" height="428">
      </div>
      <div class="bio">
        <small class="eyebrow">${t.studio} ${arrow()}</small>
        <h2>${t.studioTitle}</h2>
        <p>${reach?.trust || t.studioIntro}</p>
        <details class="eric-film"><summary>▶ &nbsp; Eric / KitaFold &nbsp; · &nbsp; 00:22 &nbsp; EN</summary>
          <video width="1280" height="720" preload="none" controls playsinline muted aria-label="Eric / KitaFold · ${t.web} · SEO" src="${root}assets/meet-eric.mp4"></video>
        </details>
        <button type="button" class="intro-replay" hidden>${icon('motionWeb')}${openingLabel} · 00:19</button>
        <div class="disciplines">${['web', 'seo'].map((k) => `<a href="${link('quote')}?add=${k}">${icon(k)}${t[k]} ${arrow()}</a>`).join('')}</div>
        <div class="bio-links">${btn('studio', t.moreAbout, 'outline')}
          <a class="under" href="${link('studio')}#kitafold">${d.caseTitle}${arrow()}</a>
        </div>
      </div>
    </div></section>`

  const fold = `<div class="fold-scene">
      <div class="fold-object">
        <img loading="lazy" src="${root}assets/chrome-0.webp" width="1152" height="1152" alt="">
        <canvas width="480" height="480" aria-hidden="true"></canvas>
      </div>
      <div class="fold-controls">
        <button data-back aria-label="${t.back}">${arrow('left')}</button>
        <span>Fold <output>01</output></span>
        <button data-forward aria-label="${t.next}">${arrow('right')}</button>
        <button class="fold-pause pause" hidden data-play="${t.play}" data-pause="${t.pause}" aria-label="${t.pause}"></button>
      </div>
    </div>`
  const work = `<div class="all-work"><a href="${link('work')}#portfolio">${t.work} ${diagonal}</a></div>`
  // One card per project on every viewport.
  const print = (id) => {
    const item = portfolio.find(entry => entry.cover.startsWith(id + '-'))
    const { cover, name, role, category, height, width = 1200 } = item
    const title = role ? labels.project[role].title : name
    const caption = role ? labels.project[role].body : labels[category] + ' · DEMO'
    const href = link('work') + '#' + (role ? 'kita-go-' + role : cover.slice(0, -5))
    const image = `<img class="work-photo" loading="lazy" src="${root}assets/portfolio/${cover}" width="${width}" height="${height}" alt="">`
    return `<a class="project" href="${href}" aria-label="${title} · ${caption}">
        <div><div class="sample">${image}</div></div>
        <strong>${title}</strong><span>${role ? 'Kita GO' : 'DEMO'} ${arrow()}</span></a>`
  }
  const gallery = `<section id="projects" class="dark ruled">
      ${ribbon(labels.heading, arrow)}
      <template id="tour-player" data-audio="${audio}">
        <div class="reel">
          <h2>${tour} <small>00:48</small></h2>
          <div class="reel-screen">
            <video width="1280" height="720" controls playsinline preload="auto" aria-label="${tour}"></video>
            <button class="reel-start" type="button" hidden>${icon('motionWeb')}${t.play}</button>
          </div>
          <a class="reel-fallback under" href="${link('work')}" hidden>${t.work} ${arrow()}</a>
          <div class="reel-panel">
            <button class="reel-sound" type="button" aria-label="${sound}" aria-pressed="true" data-label="${sound}" data-prompt="${prompt}">
              ${speaker}<span>${sound}</span>
            </button>
            <div class="tour-languages" role="group" aria-label="Audio">
              <button type="button" data-voice="en" lang="en">EN</button>
              <button type="button" data-voice="zh" lang="zh">中文</button>
            </div>
            <a class="under" href="${wa}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}WhatsApp</a>
            ${btn('quote', t.quote, 'lime')}
          </div>
        </div>
      </template>
      <div class="works">
        <div class="lane">${['09', '06', '04', '05'].map(print).join('')}</div>
        <div class="lane">${['01', '03', '08', '02'].map(print).join('')}</div>
        <div class="lane system-lane">${fold}${['28', '25', '27', '26'].map(print).join('')}${work}</div>
      </div>
    </section>`

  const serviceIntro = `<div class="spread"><small class="eyebrow">${t.services} ${arrow()}</small>
      <h2>${t.servicesTitle}</h2><p>${t.servicesIntro}</p>${btn('services', t.services, 'outline')}</div>`
  return { hero, intro, gallery, serviceIntro }
}

// Keep the visible names brief. Translations and screen-reader text come from
// the same service catalogue as the quote builder.
const openingServices = [
  ['web', 'Web design'],
  ['landing', 'Landing pages'],
  ['shop', 'Online stores'],
  ['scheduling', 'Online booking'],
  ['maintenance', 'Website care'],
  ['seo', 'SEO'],
]
const speaker = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 9h4l5-4v14l-5-4H3Z"/>
        <path class="waves" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>
        <path class="muted" d="m16 10 5 5m0-5-5 5"/>
      </svg>`
const soundLabels = {
  en: ['Sound', 'Tap for sound'],
  'zh-Hans': ['声音', '轻点开启声音'],
  'zh-HK': ['聲音', '輕觸開啟聲音'],
  'zh-TW': ['聲音', '輕觸開啟聲音'],
  ms: ['Bunyi', 'Ketik untuk bunyi'],
  vi: ['Âm thanh', 'Chạm để bật âm thanh'],
  th: ['เสียง', 'แตะเพื่อเปิดเสียง'],
  km: ['សំឡេង', 'ប៉ះដើម្បីបើកសំឡេង'],
  ja: ['音声', 'タップして音声をオン'],
  ko: ['소리', '탭하여 소리 켜기'],
  id: ['Suara', 'Ketuk untuk menyalakan suara'],
  es: ['Sonido', 'Toca para activar el sonido'],
  fr: ['Son', 'Touchez pour activer le son'],
  de: ['Ton', 'Tippen für Ton'],
  'pt-BR': ['Som', 'Toque para ativar o som'],
}
export function homeOpening(t, lang, root) {
  const [sound, prompt] = soundLabels[lang] || soundLabels.en
  const services = openingServices.map(([key]) => t[key])
  const names = openingServices.map(([, name]) => `<span>${name}</span>`).join('')
  const captions = lang === 'en' ? '' : services.map((name) => `<span>${name}</span>`).join('')
  return `<div id="intro" hidden role="group" aria-label="KitaFold · ${services.join(' · ')}">
    <audio preload="none" data-src="${root}assets/opening.m4a"></audio>
    <button type="button" class="opening-audio" aria-pressed="false" aria-label="${sound}" hidden>
      <span>${prompt}</span>
      ${speaker}
    </button>
    <div class="opening-type" aria-hidden="true" lang="en">
      <div class="opening-pair">
        <div class="opening-action"><span><span>we</span> do</span><i></i></div>
        <div class="opening-reel"><div class="opening-roll">${names}</div></div>
        <div class="opening-captions" lang="${lang}">${captions}</div>
      </div>
      <div class="opening-follow"></div>
      <div class="opening-beat"><b>us</b><span>now</span></div>
      <div class="opening-tag"><b>#</b>kita<b>fold</b></div>
      <div class="opening-signature"><div class="opening-brand"><img src="${root}assets/k.svg" alt="">KitaFold</div></div>
    </div>
    <div class="opening-summary" aria-hidden="true">${services.map((name) => `<div>${name}</div>`).join('')}</div>
  </div>`
}
