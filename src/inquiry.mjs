// Only public form endpoints are supported. No access tokens or private credentials in client code.
export function inquiryProvider(url) {
  if (!url) return ''
  if (typeof url === 'string') {
    if (/^https:\/\/formspree\.io\/f\/[a-z0-9_-]+$/i.test(url)) return 'Formspree'
    if (
      /^https:\/\/formsubmit\.co\/ajax\/(?:[a-z0-9_-]{12,}|[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})$/i.test(
        url,
      )
    )
      return 'FormSubmit'
  }
  throw Error('Invalid public enquiry form endpoint')
}
export function contactType(value) {
  if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>.]+$/.test(value)) return 'email'
  const digits = value.replace(/[ ().-]/g, '')
  return /^\+?[1-9]\d{6,14}$/.test(digits) ? 'phone' : ''
}
export function inquiryFields(receipt) {
  const { customer, reply, siteType, language, id, text, items, groups, code, market, taxBps } = receipt
  if (!customer.trim() || !contactType(reply) || !items.length) throw Error('Incomplete enquiry')
  const [once, monthlyGroup] = groups
  const total = (g) =>
    !g.count
      ? '—'
      : g.usd == null
        ? 'On request'
        : (g.from ? 'From ' : '') + 'USD ' + (g.usd / 100).toFixed(2)
  return {
    _subject: 'KitaFold · ' + id + ' · ' + siteType,
    name: customer,
    [contactType(reply)]: reply,
    Reference: id,
    Website: siteType,
    Language: language,
    Services: items
      .map(
        (item) =>
          item.key +
          ' × ' +
          item.n +
          (item.languagePages
            ? ' (' + item.languagePages + (item.languagePages > 10 ? '+' : '') + ' pages each)'
            : ''),
      )
      .join(', '),
    'One-time estimate': total(once),
    'Monthly estimate': total(monthlyGroup),
    'Tax on taxable items': taxBps / 100 + '%',
    Currency: code,
    'Market date': market?.date || '—',
    'Customer estimate and brief': text,
  }
}
async function postForm(url, data, request) {
  const controller = new AbortController()
  // Forwarding can complete before the provider acknowledges the POST. Wait for
  // the original response and never retry it automatically on a slow connection.
  const timeout = setTimeout(() => controller.abort(), 60_000)
  try {
    const response = await request(url, {
      method: 'POST',
      body: JSON.stringify(data),
      credentials: 'omit',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      referrerPolicy: 'strict-origin',
      redirect: 'error',
      signal: controller.signal,
    })
    if (!response.ok) throw Error('Delivery not confirmed')
    return await response.json()
  } finally {
    clearTimeout(timeout)
  }
}
function acceptedSubmission(provider, body) {
  const ok =
    provider === 'FormSubmit' ? body?.success === true || body?.success === 'true' : body?.ok === true
  return (
    ok && !body.error && !body.errors?.length && !/activat|verif(y|ication)/i.test(body.message || '')
  )
}
export async function deliverInquiry(url, receipt, request = fetch) {
  if (receipt.demo) throw Error('Delivery unavailable')
  return deliverContact(url, inquiryFields(receipt), request)
}
export async function deliverContact(url, data, request = fetch) {
  const provider = inquiryProvider(url)
  if (!provider) throw Error('Delivery unavailable')
  const body = await postForm(url, data, request)
  if (!acceptedSubmission(provider, body)) throw Error('Delivery not confirmed')
}
