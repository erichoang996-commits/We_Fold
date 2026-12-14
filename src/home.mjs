// Repeated lettering is decorative. Only the first label is a heading.
export function ribbon(label, arrow, heading = 'h2') {
  const letters = (hidden) => `<span${hidden ? ' aria-hidden="true"' : ''}>${label} ${arrow()}</span>`
  const pair = letters(true) + letters(true)
  return `<div class="ribbon"><${heading}>${letters(false)}${letters(true)}${pair}</${heading}><div aria-hidden="true">${pair + pair}</div></div>`
}

export function homeSections({ t, root, link, arrow, btn, contact, packages, examples }) {
  const number = (n) => String(n).padStart(2, '0')
  const wa = `https://wa.me/${contact.whatsapp}`
  const phone = '+' + contact.whatsapp.replace(/^(60)(11)(\d{4})(\d{4})$/, '$1 $2-$3 $4')
  const diagonal = `<svg viewBox="0 0 100 100" aria-hidden="true" class="diagonal"><path d="M6 79 57 28H14V6H94V86H72V43L21 94Z"/></svg>`
  const spark = `<svg class="spark" aria-hidden="true" viewBox="0 0 100 100"><path fill="currentColor" d="M50 0Q52 48 100 50Q52 52 50 100Q48 52 0 50Q48 48 50 0"/></svg>`
  const hero = `<section class="hero ruled" aria-labelledby="welcome">
      <div class="hero-scene" aria-hidden="true"><img src="${root}assets/editorial.webp" width="1254" height="1254" alt="" fetchpriority="high"></div>
      <div class="hero-copy">
        <a class="about-link" href="${link('studio')}" aria-label="Eric · ${t.moreAbout}">
          <h1 id="welcome" lang="en">Hi, I’m Eric.</h1>${arrow()}
        </a>
        <div class="hero-display" lang="en">
          <div>I build <span>websites</span></div>
          <div>${diagonal} <span>that get <b>found.</b></span></div>
        </div>
        <p>${t.role.replace('，', '，<br>')}</p>
        <div class="hero-links">
          <a href="${link('services')}#types"><b>${number(packages.length)}</b>${t.compare}</a>
          <a href="#projects"><b>${number(Object.keys(examples).length)}</b>${t.view}</a>
        </div>
      </div>
      <button class="watch" aria-haspopup="dialog" aria-label="${t.play} · ${t.workTitle}">
        <svg aria-hidden="true" viewBox="0 0 120 120"><defs><path id="orbit" d="M60 60m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0"/></defs>
          <text><textPath href="#orbit" textLength="301">PLAY SHOWREEL • KITAFOLD • PLAY SHOWREEL • KITAFOLD • </textPath></text></svg>
        <span></span>
      </button>
      <div class="hero-foot">
        ${spark}
        <div class="hero-contact">
          <a href="mailto:${contact.email}">${contact.email}</a>
          <a href="${wa}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +${contact.whatsapp}">${phone}</a>
        </div>
        <a class="scroll" href="#projects" aria-label="${t.view}">${t.scroll} ${arrow('down')}</a>
      </div>
    </section>
    <div class="hello">
      <a href="${wa}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp · Eric">
        <picture><img src="${root}assets/eric.webp" width="98" height="126" alt=""></picture><span lang="en">Hello!</span>
      </a>
      <button aria-label="${t.close}">×</button>
    </div>
    <a href="#top" class="to-top" aria-label="${t.top}">${arrow()}</a>`

  const intro = `<section class="identity"><div class="wrap block">
      <div class="portraits" aria-hidden="true">
        <div class="print proof"></div>
        <img loading="lazy" src="${root}assets/eric.webp" alt="" width="740" height="740">
      </div>
      <div class="bio">
        <small class="eyebrow">${t.studio} ${arrow()}</small>
        <h2>${t.studioTitle}</h2>
        <p>${t.studioIntro}</p>
        <div class="disciplines">${['web', 'seo'].map((k) => `<a href="${link('quote')}?add=${k}">${t[k]} ${arrow()}</a>`).join('')}</div>
        ${btn('studio', t.moreAbout, 'outline')}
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
  const work = `<div class="all-work"><a href="${link('work')}">${t.tryDemos} ${diagonal}</a></div>`
  const mockup = (key, art) =>
    `<a class="print ${art}" href="${link('work')}#demo-${key}" aria-label="${t[key]} · ${t[key + 'Action']}">${arrow()}</a>`
  const gallery = (buttons) => `<section id="projects" class="dark ruled">
      ${ribbon(t.workTitle, arrow)}
      <div class="works">
        <div class="lane">${mockup('corporate', 'laptop')}${buttons[0]}${buttons[1]}${mockup('shop', 'phones')}</div>
        <div class="lane">${fold}${buttons[2]}${buttons[3]}${work}</div>
      </div>
    </section>`
  const serviceIntro = `<div class="spread"><small class="eyebrow">${t.services} ${arrow()}</small>
      <h2>${t.servicesTitle}</h2><p>${t.servicesIntro}</p>${btn('services', t.services, 'outline')}${spark}</div>`
  return { hero, intro, gallery, serviceIntro }
}
