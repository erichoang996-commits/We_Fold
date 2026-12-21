// All covers and outbound links are usable before the filters load.
{
  const directory = document.querySelector('#portfolio')
  const filters = Array.from(directory.querySelectorAll('[data-sector]'))
  const search = directory.querySelector('input')
  const empty = directory.querySelector('.work-empty')
  const count = directory.querySelector('output b')
  const normalize = (text) => text.normalize('NFKC').toLowerCase().trim()
  const entries = Array.from(directory.querySelectorAll('.website'), (row) => ({
    row,
    keywords: normalize(row.textContent + ' ' + row.querySelector('a').href),
  }))
  let selected = 'all'
  function update() {
    const words = normalize(search.value).split(/\s+/)
    let total = 0
    for (const { row, keywords } of entries) {
      const included =
        selected === 'all' || row.dataset.category === selected || row.dataset.kind === selected
      row.hidden = !included || !words.every((word) => keywords.includes(word))
      if (!row.hidden) total++
    }
    count.textContent = String(total).padStart(2, '0')
    empty.hidden = total > 0
  }
  function select(id) {
    selected = id
    for (const button of filters) button.setAttribute('aria-pressed', button.dataset.sector === selected)
    update()
  }
  for (const button of filters) button.addEventListener('click', () => select(button.dataset.sector))
  search.addEventListener('input', update)
  empty.querySelector('button').addEventListener('click', () => {
    search.value = ''
    select('all')
    search.focus()
  })
  update()
}
