import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { prepare, notify } from '../tools/indexnow.mjs'

const home = 'https://kitafold.com/'
const unexpected = async () => assert.fail('No network call expected')

test('rotating the key verifies the homepage once and preserves the rest of the cache', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'kf-key-'))
  t.after(() => rmSync(dir, {recursive:true, force:true}))
  const urls = [home, home + 'seo/']
  const old = {}
  writeFileSync(join(dir, 'sitemap.xml'), urls.map(url => `<url><loc>${url}</loc></url>`).join(''))
  for (const url of urls) {
    const html = `<link rel="canonical" href="${url}">`
    const folder = join(dir, new URL(url).pathname)
    mkdirSync(folder, {recursive:true})
    writeFileSync(join(folder, 'index.html'), html)
    old[url] = createHash('sha256').update(html).digest('hex')
  }
  const pages = prepare(dir)
  const result = await notify(pages, old, async (url, options) => {
    if (!options.method) return new Response(readFileSync(join(dir, new URL(url).pathname)))
    const body = JSON.parse(options.body)
    assert.deepEqual(body.urlList, [home])
    assert.equal(readFileSync(join(dir, body.key + '.txt'), 'utf8'), body.key)
    return new Response(null, {status:200})
  })
  assert.deepEqual(result, {count:1, status:200})
  assert.deepEqual(await notify(prepare(dir), pages, unexpected), {count:0})
})

test('IndexNow prepares a public proof and ignores changes to the embedded market snapshot', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'kf-indexnow-'))
  t.after(() => rmSync(dir, {recursive:true, force:true}))
  const write = (page, market) => writeFileSync(join(dir, 'index.html'),
    `<link rel="canonical" href="${home}">${page}<script type="application/json" id="state">${market}</script>`)
  const map = (url) => writeFileSync(join(dir, 'sitemap.xml'), `<urlset><url><loc>${url}</loc></url></urlset>`)
  map(home)
  write('Web design', '{}')
  const previous = prepare(dir)
  write('Web design', '{"config":{"market":{"date":"2026-04-29"}}}')
  assert.deepEqual(await notify(prepare(dir), previous, unexpected), {count:0})
  write('Web design and SEO', '{}')
  const pages = prepare(dir)
  assert.notDeepEqual(pages, previous)
  const requests = []
  const result = await notify(pages, {}, async (url, options) => {
    requests.push(url)
    if (!options.method) return new Response(readFileSync(join(dir, new URL(url).pathname)))
    const body = JSON.parse(options.body)
    assert.equal(options.method, 'POST')
    assert.equal(body.host, 'kitafold.com')
    assert.equal(body.keyLocation, home + body.key + '.txt')
    assert.equal(body.keyLocation, requests[0])
    assert.deepEqual(body.urlList, [home])
    return new Response(null, {status:202})
  })
  assert.deepEqual(result, {count:1,status:202})
  assert.equal(requests[1], 'https://www.bing.com/indexnow')
  write('<meta name="robots" content="noindex,nofollow">', '{}')
  assert.throws(() => prepare(dir), /canonical/)
  map(home + '?ref=draft')
  assert.throws(() => prepare(dir), /Unexpected/)
})

test('IndexNow only sends added, updated and removed canonical URLs', async () => {
  const old = { [home]:'same', [home+'seo/']:'old', [home+'old/']:'removed' }
  const next = { [home]:'same', [home+'seo/']:'new', [home+'zh-Hans/']:'added' }
  const proof = url => new Response(new URL(url).pathname.slice(1, -4))
  assert.deepEqual(await notify(next, old, async (url, options) => {
    if (!options.method) return proof(url)
    assert.deepEqual(JSON.parse(options.body).urlList, [home+'seo/', home+'zh-Hans/', home+'old/'])
    return new Response(null, {status:200})
  }), {count:3,status:200})
  await assert.rejects(notify(next, old, async (url, options) => {
    if (options.method) return unexpected()
    return new Response('wrong key')
  }), /did not match/)
  for (const status of [403, 429, 503])
    await assert.rejects(notify(next, old, async (url, options) =>
      options.method ? new Response(null, {status}) : proof(url)), new RegExp('HTTP ' + status))
  for (const url of ['https://example.org/', home+'#x', home+'quote/?add=shop', home+'../'])
    await assert.rejects(notify(next, {[url]:'old'}, unexpected), /Unexpected/)
})
