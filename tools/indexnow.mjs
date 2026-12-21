// Enabled by the KitaFold production workflow. The key is public
// by design: IndexNow checks for this exact text at the website root.
import { createHash } from 'node:crypto'
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const host = 'kitafold.com'
const key = 'c1d2b96e56f14b58851c34fafe9de9b8'
const keyLocation = `https://${host}/${key}.txt`
const cache = '.cache/indexnow.json'

function checkUrl(url) {
  if (!/^https:\/\/kitafold\.com\/(?:[a-zA-Z0-9-]+\/)*$/.test(url)) throw Error('Unexpected public URL')
}

// The static builder writes one canonical directory URL per <loc>. The JSON
// runtime state contains changing rates. The HTML and JSON-LD include USD offers.
export function prepare(dir) {
  const xml = readFileSync(join(dir, 'sitemap.xml'), 'utf8')
  const pages = {}
  for (const [, url] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    checkUrl(url)
    const html = readFileSync(join(dir, new URL(url).pathname, 'index.html'), 'utf8')
    if (pages[url] || !html.includes(`<link rel="canonical" href="${url}">`) ||
        /<meta name="robots" content="[^"]*noindex/i.test(html)) throw Error('Invalid canonical page: ' + url)
    const stable = html.replace(/<script type="application\/json" id="state">.*?<\/script>/s, '')
    // Verify a rotated proof with one homepage submission. Other unchanged
    // URLs retain their fingerprints, including across the first rotation.
    const fingerprint = createHash('sha256').update(stable)
    if (url === `https://${host}/`) fingerprint.update(key)
    pages[url] = fingerprint.digest('hex')
  }
  if (!pages[`https://${host}/`] || Object.keys(pages).length !== xml.split('<url>').length - 1)
    throw Error('Incomplete sitemap')
  writeFileSync(join(dir, key + '.txt'), key)
  return pages
}

export async function notify(pages, previous, request = fetch) {
  const urls = new Set([...Object.keys(pages), ...Object.keys(previous)])
  const urlList = []
  for (const url of urls) {
    checkUrl(url)
    if (pages[url] !== previous[url]) urlList.push(url)
  }
  if (!urlList.length) return { count: 0 }
  if (urlList.length > 10000 || !pages[`https://${host}/`]) throw Error('Invalid IndexNow batch')
  const proof = await request(keyLocation, { redirect: 'error', signal: AbortSignal.timeout(15000) })
  if (proof.status !== 200 || (await proof.text()).trim() !== key)
    throw Error('The live IndexNow verification file did not match (HTTP ' + proof.status + ')')
  if (request === fetch) console.log('::notice::Verified ' + keyLocation + ' (HTTP 200). Submitting ' + urlList.length + ' URLs to Bing.')
  const response = await request('https://www.bing.com/indexnow', {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(20000),
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  })
  if (![200, 202].includes(response.status)) {
    const detail = (await response.text()).replace(/<[^>]*>/g, ' ').replace(/[^a-zA-Z0-9. -]/g, ' ').replace(/ +/g, ' ').trim()
    throw Error('Bing IndexNow HTTP ' + response.status + ' ' + detail.slice(0, 200))
  }
  return { count: urlList.length, status: response.status }
}

if (process.argv[1] === import.meta.filename) {
  const env = process.env
  if (process.argv[2] === 'prepare') {
    const pages = prepare('dist')
    if (env.GITHUB_OUTPUT) appendFileSync(env.GITHUB_OUTPUT, 'pages=' + JSON.stringify(pages) + '\n')
    console.log(Object.keys(pages).length + ' public URLs prepared locally.')
  } else if (process.argv[2] === 'notify' && env.GITHUB_ACTIONS === 'true' &&
      env.GITHUB_REF === 'refs/heads/main' && env.KITAFOLD_INDEXNOW === 'true') {
    const pages = JSON.parse(env.INDEXNOW_PAGES)
    const previous = existsSync(cache) ? JSON.parse(readFileSync(cache, 'utf8')) : {}
    const { count, status } = await notify(pages, previous).catch(error => {
      const cause = error.cause?.code || error.cause?.message || ''
      console.error('::error::' + error.message + ' ' + cause)
      throw error
    })
    if (count) {
      mkdirSync('.cache', { recursive: true })
      writeFileSync(cache, JSON.stringify(pages))
      appendFileSync(env.GITHUB_OUTPUT, 'cache=true\n')
      console.log(`::notice::IndexNow received ${count} URLs. HTTP ${status}` +
        (status === 202 ? ' (key verification pending).' : '.'))
    } else console.log('No public page changes to report.')
  } else throw Error('Use prepare locally. Only opted-in main deployments can notify IndexNow.')
}
