// Tiny static server for dist/ that mimics Render's _redirects clean-URL
// rewrites (/foo → /foo.html). QA only, not deployed.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { join, extname } from 'node:path'

const root = join(import.meta.dirname, 'dist')
const types = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.xml': 'application/xml', '.woff2': 'font/woff2',
  '.txt': 'text/plain',
}

createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  if (path === '/') path = '/index.html'
  else if (!extname(path)) path = `${path}.html`
  try {
    const body = await readFile(join(root, path))
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' })
    res.end(body)
  } catch {
    const body = await readFile(join(root, '404.html'))
    res.writeHead(404, { 'content-type': 'text/html' })
    res.end(body)
  }
}).listen(4177, () => console.log('qa server on http://localhost:4177'))
