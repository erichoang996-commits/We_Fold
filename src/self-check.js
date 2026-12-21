// Only stable issue IDs and answers are kept in this tab. The text is always
// taken from the current locale. No account, URL scan or automatic submission.
function installSelfCheck(section, modal, detail) {
  const key = 'kf-check-v1'
  const issues = [...section.querySelectorAll('[data-issue]')]
  const answers = new Map()

  function paint(issue) {
    const value = answers.get(issue.dataset.issue)
    issue.toggleAttribute('data-answered', !!value)
    for (const button of issue.querySelectorAll('[data-answer]'))
      button.setAttribute('aria-pressed', button.dataset.answer === value)
    for (const route of issue.querySelectorAll('[data-route]'))
      route.hidden = route.dataset.route !== value
  }
  function updateCount() {
    section.toggleAttribute('data-started', answers.size > 0)
    for (const count of section.querySelectorAll('[data-count]')) count.textContent = answers.size
  }
  function restore() {
    answers.clear()
    try {
      const saved = JSON.parse(sessionStorage.getItem(key)) || {}
      for (const [id, value] of Object.entries(saved)) {
        if (issues.some((issue) => issue.dataset.issue === id) && ['yes', 'no'].includes(value))
          answers.set(id, value)
      }
    } catch {}
    issues.forEach(paint)
    updateCount()
  }
  function save() {
    updateCount()
    try {
      if (answers.size) sessionStorage.setItem(key, JSON.stringify(Object.fromEntries(answers)))
      else sessionStorage.removeItem(key)
    } catch {}
  }

  function showPlan() {
    if (!answers.size) return
    const plan = section.querySelector('template').content.firstElementChild.cloneNode(true)
    const text = [plan.querySelector('h2').textContent + ' · KitaFold']
    const contact = plan.querySelector('[data-discuss]')
    const questions = [contact.dataset.discuss]
    for (const [id, value] of answers) {
      const issue = issues.find((issue) => issue.dataset.issue === id)
      const title = issue.querySelector('strong').textContent
      const tip = issue.querySelector('.issue-tip').textContent
      const question =
        issue.querySelector('.issue-question').textContent +
        ' — ' +
        issue.querySelector('[aria-pressed=true]').textContent
      const advice = issue.querySelector('[data-route="' + value + '"] p').textContent
      const item = document.createElement('li')
      for (const [tag, content] of [
        ['h3', title],
        ['p', tip],
        ['small', question],
        ['p', advice],
      ]) {
        const node = document.createElement(tag)
        node.textContent = content
        item.append(node)
      }
      plan.querySelector('ol').append(item)
      text.push([text.length + '. ' + title, tip, question, advice].join('\n'))
      questions.push('• ' + title)
    }
    const report = text.join('\n\n')
    // Share only the topics in the optional WhatsApp draft. Keep the full plan local.
    contact.onclick = () => window.open(
      'https://wa.me/' + config.whatsapp + '?text=' + encodeURIComponent(questions.join('\n')),
      '_blank', 'noopener,noreferrer',
    )
    const copy = plan.querySelector('[data-copy]')
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(report)
        copy.textContent = t.copied
      } catch {
        const fallback = plan.querySelector('textarea')
        fallback.value = report
        fallback.hidden = false
        fallback.select()
      }
    }
    plan.querySelector('[data-download]').onclick = () => {
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob(['\ufeff', report], { type: 'text/plain;charset=utf-8' }))
      a.download = 'KitaFold-' + lang + '.txt'
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 30000)
    }
    detail.replaceChildren(plan)
    modal.showModal()
    modal.scrollTop = 0
  }

  restore()
  section.dataset.ready = ''
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) restore()
  })
  section.addEventListener('click', (event) => {
    const button = event.target.closest('button')
    if (!button) return
    if (button.matches('.view-plan')) return showPlan()
    if (button.matches('[data-clear]')) {
      answers.clear()
      for (const issue of issues) {
        paint(issue)
        issue.open = false
      }
      save()
      issues[0].querySelector('summary').focus()
      return
    }
    const issue = button.closest('[data-issue]')
    if (!issue) return
    const id = issue.dataset.issue
    const value = button.dataset.answer
    if (value === answers.get(id)) answers.delete(id)
    else answers.set(id, value)
    paint(issue)
    save()
    if (answers.has(id)) ensureVisible(issue.querySelector('.issue-body'))
  })
  // If a question was opened near the bottom edge, bring its instructions
  // into view without jumping past the selected heading.
  function ensureVisible(node) {
    requestAnimationFrame(() => {
      const box = node.getBoundingClientRect()
      if (box.bottom > innerHeight - 16 && box.top > 0)
        node.scrollIntoView({
          block: box.height > innerHeight - 140 ? 'start' : 'nearest',
          behavior: reduced ? 'instant' : 'smooth',
        })
    })
  }
  for (const issue of issues)
    issue.addEventListener('toggle', () => {
      if (issue.open) ensureVisible(issue)
    })
}
