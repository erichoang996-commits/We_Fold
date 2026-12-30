import { createGzip } from 'node:zlib'
import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { resolve, extname, sep } from 'node:path'
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.mp4': 'video/mp4',
  '.vtt': 'text/vtt; charset=utf-8',
  '.m4a': 'audio/mp4',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
}
const root = resolve(process.argv[2] || 'dist')
createServer((req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    const path = resolve(
      root,
      '.' + decodeURIComponent(url.pathname) + (url.pathname.endsWith('/') ? 'index.html' : ''),
    )
    if (!path.startsWith(root + sep) || !statSync(path).isFile()) throw Error()
    const size = statSync(path).size
    const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
    const start = range ? Number(range[1]) : 0
    const end = range?.[2] ? Math.min(size - 1, Number(range[2])) : size - 1
    if (start > end) {
      res.writeHead(416)
      return res.end()
    }
    if (range) res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`)
    const gzip =
      !range &&
      /html|css|js|xml|svg|txt/.test(extname(path)) &&
      /\bgzip\b/.test(req.headers['accept-encoding'] || '')
    if (gzip) res.setHeader('Content-Encoding', 'gzip')
    else res.setHeader('Content-Length', end - start + 1)
    res.writeHead(range ? 206 : 200, {
      'Content-Type': mime[extname(path)] || 'application/octet-stream',
      Vary: 'Accept-Encoding',
      'Accept-Ranges': 'bytes',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': /woff2|webp|mp4|m4a/.test(path) ? 'public,max-age=3600' : 'no-cache',
    })
    if (req.method === 'HEAD') return res.end()
    const stream = createReadStream(path, { start, end })
    const body = gzip ? stream.pipe(createGzip()) : stream
    res.on('close', () => stream.destroy())
    body.pipe(res)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
}).listen(Number(process.env.PORT || 3000), '0.0.0.0', () =>
  console.log('KitaFold preview on port ' + (process.env.PORT || 3000)),
)
