export function poster(title = 'Forma', bg = '#ff562c', ink = '#171310') {
  const clean = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const len = Math.max(1, [...title].length)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 740" width="600" height="740" fill="${ink}" font-family="Arial,sans-serif">
    <path fill="${bg}" d="M0 0h600v740H0z"/>
    <text x="24" y="170" font-size="${Math.min(200, 960 / len)}" letter-spacing="-.085em" font-weight="bold" textLength="538" lengthAdjust="spacingAndGlyphs">${clean}</text>
    <path stroke="${ink}" stroke-width="2" d="M34 208H566M34 678H566"/>
    <g transform="translate(300 445) rotate(-28)">${Array.from({ length: 23 }, (_, i) => `<ellipse rx="238" ry="69" fill="none" stroke="${ink}" stroke-width="6" transform="rotate(${i * 6 - 63}) scale(${0.88 + 0.12 * Math.cos(i * 0.28)})"/>`).join('')}</g>
    <text x="35" y="715" font-size="18">KitaFold  /  Type Studies</text><text x="565" y="715" font-size="18" text-anchor="end">01 — 03</text></svg>`
}
export const works = { kinetic: 'motion', poster: 'identity', planner: 'product', book: 'product' }
export function cover(key, t, root) {
  if (key === 'kinetic')
    return `<div class="cover kinetic"><img loading="lazy" width="960" height="900" src="${root}assets/poster.webp" alt=""><strong>Kinetic<br>Studies</strong></div>`
  if (key === 'poster')
    return `<div class="cover prints"><figure>${poster('Forma', '#c6beab')}</figure><figure>${poster()}</figure></div>`
  if (key === 'planner')
    return `<div class="cover sprint"><div><b>↱ Sprint</b><h3>${t.planner}</h3><div class="meter"></div>${['web', 'pages', 'seo'].map((k, i) => `<p>▣   ${t[k]} <small>${[t.done, t.doing, t.todo][i]}</small></p>`).join('')}</div></div>`
  return `<div class="cover booking"><div><b>◒   Orbit</b><h3>${t.date}</h3><div>${Array.from({ length: 28 }, (_, i) => `<span>${i + 1}</span>`).join('')}</div><small>10:00    12:00    14:00</small></div></div>`
}
