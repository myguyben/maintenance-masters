import type { APIRoute } from 'astro'
import { SITE } from '../lib/site'

/**
 * Custom sitemap endpoint at the plain /sitemap.xml URL. Clean extensionless
 * URLs (matching the canonicals) — Render's _redirects rules serve them.
 */
const ROUTES = [
  '/',
  '/contact',
  '/service/landscaping',
  '/service/pressure-washing',
  '/service/window-washing',
  '/service/snow-ice',
  '/quote/landscaping',
  '/quote/pressure-washing',
  '/quote/window-washing',
  '/quote/snow-ice',
  '/policies/privacy-policy',
  '/policies/terms-conditions',
]

export const GET: APIRoute = () => {
  const buildDate = new Date().toISOString().slice(0, 10)
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (route) => `  <url>
    <loc>${SITE.url}${route === '/' ? '' : route}</loc>
    <lastmod>${buildDate}</lastmod>
  </url>`
).join('\n')}
</urlset>
`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
