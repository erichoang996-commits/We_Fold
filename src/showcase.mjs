// Keys match the public catalogue, so the same sample always selects the right quote item.
export const examples = { corporate: 'sites', shop: 'shop', landing: 'sites', seo: 'seo' }

function searchArtwork() {
  const rings = Array.from({ length: 7 }, (_, i) => {
    const r = ((i + 1) * Math.PI) / 16
    const x = (92 * Math.cos(r)).toFixed(2)
    const y = (92 * Math.sin(r)).toFixed(2)
    return `<ellipse rx="${y}" ry="92"/><path d="M-${x} ${y}H${x}M-${x} -${y}H${x}"/>`
  }).join('')
  return `<svg class="atlas" viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-width="1.25">
    <circle r="92"/><path d="M-92 0H92M0-92V92"/>${rings}</svg>
    <div class="query"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7.5"/><path d="M15 15l7 7"/></svg>KitaFold<i></i>
    <svg class="click-arrow" viewBox="0 0 50 60"><path fill="currentColor" stroke="white" stroke-width="2" d="M3 3v49l12-12 8 17 9-4-8-17h18Z"/></svg></div>`
}

// The same artwork appears in the gallery and in the interactive preview.
export function sampleArt(key) {
  let content
  if (key === 'corporate') {
    content = `<div class="photo"></div><div class="photo inside"></div>
      <div class="sample-top"><b class="arch-studio"><svg viewBox="0 0 40 32" fill="currentColor"><path d="M0 32 16 0h8L8 32zm13 0L26.5 5 40 32h-9l-5-11-5 11z"/></svg>Arch Studio</b><i class="menu-lines"></i></div>
      <div class="residence">Forest<br><em>House</em></div>
      <div class="sample-base"><i class="frame-number"></i><i class="frame-track"></i>02</div>`
  } else if (key === 'shop') {
    content = `<div class="photo"></div>
      <div class="sample-top"><b class="sona">Sona<sup>™</sup></b><div class="bag-icon">
      <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none"><path d="M4 7h16l1 14H3ZM8 10V6a4 4 0 0 1 8 0v4"/></svg><b>0</b></div></div>
      <div class="sample-base"><b>S–01</b><div class="chips"><i></i><i></i><i></i></div></div>`
  } else if (key === 'landing') {
    content = `<div class="photo"></div>
      <div class="sample-top"><svg viewBox="0 0 56 24" fill="currentColor"><path d="M0 24 14 0h11L11 24zm16 0L30 0h11L27 24zm16 0L46 0h10L42 24Z"/></svg></div>
      <div class="tempo">TEMPO<br>RUN CLUB</div>
      <div class="sample-base"><b>5K</b><b>10K</b><b>21K</b></div>`
  } else content = searchArtwork()
  return `<div class="cover sample sample-${key}" lang="en" aria-hidden="true">${content}</div>`
}
