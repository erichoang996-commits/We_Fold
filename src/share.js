// Only catalogue fields from the build enter a message. Never forward the current
// browser URL, referral, quote, contact fields or local exchange-rate estimates.
function installSharing({ words, items }) {
  function openShare(key) {
    const coverage = key === 'languages' && $('#language-pages')?.value
    const item = items[coverage > 1 ? 'languages-' + coverage : key]
    if (!item) return
    const name = key === 'all' ? t.pricingTitle : t[key]
    const { url, price, period, facts, summary, layout } = item
    const title = 'KitaFold · Eric — ' + name
    const fee = [price, period].filter(Boolean).join(' · ')
    const text = [title, fee, facts, summary, layout].filter(Boolean).join('\n')
    const message = text + '\n' + url
    const encoded = encodeURIComponent(url)
    const targets = [
      ['WhatsApp', 'https://wa.me/?text=' + encodeURIComponent(message)],
      ['LINE', 'https://social-plugins.line.me/lineit/share?url=' + encoded],
      ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + encoded],
      ['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + encoded],
    ]

    detail.innerHTML = `<section class="share-sheet">
      <h2 id="title">${words.share}</h2>
      <div class="share-content">
        <div class="share-preview">
          <div class="share-id">KitaFold / Eric</div>
          <strong></strong><span></span><small>kitafold.com</small>
        </div>
        <div class="share-options">
          <button type="button" class="share-native" hidden>${words.native} ↗</button>
          <div class="share-networks">${targets.map(([label, href]) =>
            `<a rel="noopener noreferrer nofollow" href="${href}" target="_blank">${label} <span aria-hidden="true">↗</span></a>`
          ).join('')}</div>
          <div class="share-copies">
            <button type="button" data-copy-link>${words.copy}</button>
            <button type="button" data-copy-text>${words.copyText}</button>
          </div>
          <div class="poster-options">
            <button type="button" class="send-poster" hidden>${words.image} ↗</button>
            <a class="save-poster" hidden download="KitaFold-${key}.png">↓ ${words.save}</a>
          </div>
          <div class="share-help">WeChat 微信 · Zalo · 小红书 · TikTok<br>${words.hint}</div>
          <div class="share-status" role="status"></div>
          <textarea hidden readonly rows="4" aria-label="${words.manual}"></textarea>
        </div>
      </div>
    </section>`
    const view = detail.querySelector('.share-sheet')
    const find = s => view.querySelector(s)
    find('.share-preview strong').textContent = name
    find('.share-preview span').textContent = fee || facts
    const status = find('.share-status')
    const manual = find('textarea')
    async function copy(value) {
      manual.hidden = true
      try {
        await navigator.clipboard.writeText(value)
        status.textContent = '✓ ' + words.copied
      } catch {
        status.textContent = words.manual
        manual.value = value
        manual.hidden = false
        manual.focus()
        manual.select()
      }
    }
    find('[data-copy-link]').onclick = () => copy(url)
    find('[data-copy-text]').onclick = () => copy(message)
    const native = find('.share-native')
    if (typeof navigator.share === 'function') {
      native.hidden = false
      native.onclick = async () => {
        try {
          await navigator.share({ title, text, url })
        } catch (error) {
          if (error.name === 'AbortError') return
          native.hidden = true
          status.textContent = words.hint
        }
      }
    } else find('[data-copy-link]').classList.add('primary-copy')
    modal.showModal()
    modal.scrollTop = 0

    // The local encoder is only needed when someone actually opens the share sheet.
    renderPoster(name, item, words.scan).then(blob => {
      if (!view.isConnected || !modal.open) return
      const file = URL.createObjectURL(blob)
      const save = find('.save-poster')
      save.href = file
      save.hidden = false
      const image = new Image()
      image.alt = [title, fee, facts, summary, layout, url].filter(Boolean).join(' · ')
      image.src = file
      find('.share-preview').replaceChildren(image)
      modal.addEventListener('close', () => URL.revokeObjectURL(file), {once: true})
      if (typeof navigator.canShare === 'function' && typeof navigator.share === 'function' && window.File) {
        const payload = { files:[new File([blob], save.download, {type:'image/png'})] }
        if (navigator.canShare(payload)) {
          const send = find('.send-poster')
          send.hidden = false
          send.onclick = async () => {
            try {
              await navigator.share(payload)
            } catch (error) {
              if (error.name !== 'AbortError') status.textContent = words.hint
            }
          }
        }
      }
    }).catch(() => {
      if (!status.textContent) status.textContent = words.retry
    })
  }
  for (const button of $$('[data-share]')) button.onclick = () => openShare(button.dataset.share)

  function openCatalogue() {
    if (location.hash !== '#catalogue' || !$('#catalogue')) return
    const all = $('[data-filter=all]')
    if (all?.getAttribute('aria-pressed') === 'false') all.click()
    for (const more of $$('.row details.scope-more')) more.open = true
  }
  openCatalogue()
  addEventListener('hashchange', openCatalogue)
}

// Keep the brand, price and official link in the pixels, including after a screenshot.
// Canvas height follows the translated text. No text is rasterised by an external service.
async function renderPoster(name, item, scan) {
  const [{encode}] = await Promise.all([
    import(window.kfOffline?.files['share-qr.js'] || new URL(root + 'share-qr.js', document.baseURI).href),
    document.fonts.ready,
  ])
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  const family = getComputedStyle(document.body).fontFamily
  const ink = '#10110f', lime = '#a3ff19', paper = '#fafaf8'
  const size = 1080, pad = 66
  const font = (px, weight) => weight + ' ' + px + 'px ' + family
  const segments = (s, granularity) => typeof Intl.Segmenter === 'function'
    ? Array.from(new Intl.Segmenter(lang, { granularity }).segment(s), part => part.segment)
    : Array.from(s)
  function wrap(text, width, face) {
    ctx.font = face
    const lines = []
    let line = ''
    function append(token) {
      if (line && ctx.measureText(line + token).width > width) {
        lines.push(line.trimEnd())
        line = ''
      }
      line += line ? token : token.trimStart()
    }
    for (const word of segments(text, 'word')) {
      if (ctx.measureText(word).width <= width) append(word)
      else segments(word,'grapheme').forEach(append)
    }
    if (line) lines.push(line)
    return lines
  }
  const rows = []
  let y = 198
  function block(text, px, weight, color, gap = 24) {
    if (!text) return
    const face = font(px, weight)
    const leading = Math.ceil(px * (['th','km'].includes(lang) ? 1.6 : 1.32))
    for (const line of wrap(text, size-2*pad, face)) {
      rows.push([line,face,color,y])
      y += leading
    }
    y += gap
  }
  block(name, 78, 690, ink)
  block(item.price, 63, 690, ink, 6)
  block(item.period, 35, 500, '#494d46', 30)
  const rule = y
  y += 40
  block(item.facts, 43, 650, ink, 30)
  block(item.summary, 42, 470, ink, 30)
  block(item.layout, 36, 520, '#4e5547')
  const foot = Math.max(y+34, 958)
  const scanFace = font(32, 510)
  const caption = wrap(scan, 590, scanFace)
  const bottom = Math.max(392, 234+caption.length*48)
  canvas.width = size
  canvas.height = foot+bottom
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color
    ctx.fillRect(x,y,w,h)
  }
  function label(text,face,color,x,y) {
    ctx.font = face
    ctx.fillStyle = color
    ctx.textBaseline = 'top'
    ctx.fillText(text,x,y)
  }
  const mark = new Path2D('M1 7 14 0v31L1 38zm15 7L29 0h13L24 19l18 19H27L16 26Z')
  function logo(x,y,scale,color) {
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(scale,scale)
    ctx.fillStyle = color
    ctx.fill(mark)
    ctx.restore()
  }
  rect(0,0,size,foot,paper)
  rect(0,0,size,140,lime)
  logo(pad,41,1.55,ink)
  label('KitaFold',font(55,720),ink,pad+82,42)
  ctx.textAlign = 'right'
  label('Eric   /   kitafold.com',font(32,570),ink,size-pad,54)
  ctx.textAlign = 'left'
  logo(548,245,11,'#edf2e6')
  rect(pad,rule,size-2*pad,3,'#d3d8ce')
  for (const [text,face,color,top] of rows) label(text,face,color,pad,top)
  rect(0,foot,size,bottom,ink)
  const top = foot + (bottom - (160 + caption.length*48))/2
  label('© KitaFold  /  Eric',font(32,520),paper,pad,top)
  label('kitafold.com',font(67,680),lime,pad,top+56)
  caption.forEach((line,i) => label(line,scanFace,paper,pad,top+160+48*i))
  const { data } = encode(item.url, { border:4, ecc:'Q' })
  const step = Math.floor(320/data.length)
  const width = step*data.length
  const left = size-pad-width, qrY = foot+Math.floor((bottom-width)/2)
  rect(left,qrY,width,width,'white')
  data.forEach((row,i) => row.forEach((bit,j) => {
    if (bit) rect(left+step*j,qrY+step*i,step,step,'black')
  }))
  return new Promise((resolve,reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Image unavailable')), 'image/png')
  })
}
