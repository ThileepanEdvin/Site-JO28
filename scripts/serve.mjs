import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { gzipSync } from 'node:zlib'

const mimes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
}
export async function serve(port = 0) {
  const server = createServer(async (req, res) => {
    let path
    try {
      path =
        decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(
          /^\/(?:Site-JO28\/)?/,
          '',
        ) || 'index.html'
    } catch {
      res.writeHead(400).end()
      return
    }
    const mime = mimes[extname(path)]
    const valid = mime && /^(images\/)?[\p{Letter}0-9-]+\.[a-z0-9]+$/u.test(path)
    try {
      const source = path === 'apercu.html' ? 'scripts/apercu.html' : 'dist/' + path
      const file = valid ? await readFile(source).catch(() => null) : null
      const body = file || (await readFile('dist/404.html'))
      const type = file ? mime : mimes['.html']
      const compress = type.startsWith('text') && req.headers['accept-encoding']?.includes('gzip')
      const data = compress ? gzipSync(body) : body
      res
        .writeHead(file ? 200 : 404, {
          'Content-Type': type,
          'Content-Length': data.length,
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': type.startsWith('text') ? 'no-cache' : 'private, max-age=600',
          Vary: 'Accept-Encoding',
          ...(compress ? { 'Content-Encoding': 'gzip' } : {}),
        })
        .end(req.method === 'HEAD' ? undefined : data)
    } catch {
      res.writeHead(500).end('Compilation requise')
    }
  })
  await new Promise((resolve, reject) =>
    server.once('error', reject).listen(port, '127.0.0.1', resolve),
  )
  return { server, url: `http://127.0.0.1:${server.address().port}/` }
}
if (import.meta.main) {
  const { url } = await serve(Number(process.env.PORT || 4173))
  console.log(`Paris 2024 · aperçu local : ${url}`)
}
