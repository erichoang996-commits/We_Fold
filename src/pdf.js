// A4 pages with locally rendered glyphs for scripts that standard PDF fonts lack.
// Browser printing remains available for selectable text and assistive technology.
async function downloadQuote({ text, id, layout = {} }) {
  await document.fonts.ready
  const page = document.createElement('canvas')
  page.width = 1240
  page.height = 1754
  const ctx = page.getContext('2d')
  const sheets = []
  const family = 'Inter,"Noto Sans Thai","Noto Sans Khmer",sans-serif'
  let y = 0
  function start() {
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, page.width, page.height)
    ctx.fillStyle = '#121310'
    ctx.fillRect(0, 0, page.width, 158)
    ctx.fillStyle = '#a3ff19'
    ctx.font = 'bold 60px ' + family
    ctx.fillText('KitaFold', 74, 98)
    ctx.fillStyle = '#fff'
    ctx.font = '26px ' + family
    ctx.fillText(id, 780, 94, 390)
    ctx.fillStyle = '#151610'
    ctx.font = '28px ' + family
    y = 227
  }
  function finish() {
    ctx.font = '23px ' + family
    ctx.fillText('kitafold.com   /   USD', 76, 1680)
    ctx.fillText(String(sheets.length + 1), 1120, 1680)
    const encoded = page.toDataURL('image/jpeg', 0.96).split(',')[1]
    sheets.push(Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0)))
  }
  function print(line) {
    if (y > 1600) {
      finish()
      start()
    }
    ctx.fillText(line, 76, y, 1085)
    y += line ? 43 : 26
  }
  start()
  const segmenter =
    typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(lang, { granularity: 'grapheme' }) : null
  // The layout, labels and amounts all belong to the original receipt.
  // Older saved receipts without layout metadata still print as text.
  for (const [index, line] of text.split('\n').entries()) {
    const item = layout[index]
    if (item?.style === 'period') {
      if (y > 1520) {
        finish()
        start()
      }
      ctx.fillStyle = '#171812'
      ctx.fillRect(62, y - 34, 1116, 54)
      ctx.fillStyle = '#a3ff19'
      ctx.font = 'bold 27px ' + family
      ctx.fillText(line, 76, y, 1085)
      ctx.fillStyle = '#151610'
      y += 64
      continue
    }
    if (item?.price) {
      const total = item.style === 'bill-total'
      if (y > 1592) {
        finish()
        start()
      }
      if (total) {
        ctx.fillStyle = '#e2ffb7'
        ctx.fillRect(62, y - 35, 1116, 56)
      } else if (item.style === 'subtotal') {
        ctx.fillStyle = '#c4c5c1'
        ctx.fillRect(62, y - 35, 1116, 1)
      }
      ctx.fillStyle = '#161713'
      ctx.font = (total ? 'bold 29px ' : '26px ') + family
      ctx.fillText(item.label, 76, y, 495)
      ctx.textAlign = 'right'
      ctx.fillText(item.price, item.secondary ? 816 : 1163, y, item.secondary ? 225 : 540)
      if (item.secondary) {
        ctx.font = '25px ' + family
        ctx.fillStyle = '#4a5041'
        ctx.fillText(item.secondary, 1163, y, 320)
      }
      ctx.textAlign = 'left'
      ctx.fillStyle = '#151610'
      y += total ? 63 : 53
      continue
    }
    ctx.font = '26px ' + family
    let acc = ''
    for (const item of segmenter ? segmenter.segment(line) : line) {
      const part = item.segment ?? item
      if (ctx.measureText(acc + part).width > 1080) {
        print(acc)
        acc = ''
      }
      acc += part
    }
    print(acc)
  }
  finish()
  const chunks = [],
    offsets = [0]
  let pos = 0
  function push(value) {
    chunks.push(value)
    pos += value.length
  }
  function object(i, data) {
    offsets[i] = pos
    push(i + ' 0 obj\n' + data + '\nendobj\n')
  }
  push('%PDF-1.4\n')
  object(1, '<< /Type /Catalog /Pages 2 0 R >>')
  object(
    2,
    '<< /Type /Pages /Count ' +
      sheets.length +
      ' /Kids [' +
      sheets.map((_, i) => 3 + i * 3 + ' 0 R').join(' ') +
      '] >>',
  )
  sheets.forEach((jpeg, i) => {
    const n = 3 + i * 3,
      draw = 'q 595 0 0 842 0 0 cm /Im Do Q\n'
    object(
      n,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im ${n + 2} 0 R >> >> /Contents ${n + 1} 0 R >>`,
    )
    object(n + 1, `<< /Length ${draw.length} >>\nstream\n${draw}endstream`)
    offsets[n + 2] = pos
    push(
      `${n + 2} 0 obj\n<< /Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /Width 1240 /Height 1754 /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,
    )
    push(jpeg)
    push('\nendstream\nendobj\n')
  })
  const xref = pos
  push('xref\n0 ' + offsets.length + '\n0000000000 65535 f \n')
  offsets.slice(1).forEach((n) => push(String(n).padStart(10, '0') + ' 00000 n \n'))
  push(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`)
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob(chunks, { type: 'application/pdf' }))
  link.download = id + '.pdf'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
}
