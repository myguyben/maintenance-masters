import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

/**
 * Render static sites don't rewrite /foo → /foo.html on their own, so this
 * integration generates a `_redirects` file from the actual built page list —
 * a page can never be published without its clean-URL rule.
 *
 * LEGACY_301S covers Webflow-era pages that no longer exist. The blog was a
 * single thin placeholder post, detail_* were empty CMS shells, and the
 * style guide was never meant to be public.
 *
 * No `/* /index.html 200` catch-all: unmatched paths fall through to 404.html.
 */
const LEGACY_301S = [
  ['/blog.html', '/'],
  ['/blog', '/'],
  ['/detail_post.html', '/'],
  ['/detail_post', '/'],
  ['/detail_reviews.html', '/'],
  ['/detail_reviews', '/'],
  ['/style-guide.html', '/'],
  ['/style-guide', '/'],
]

export default function renderRedirects() {
  return {
    name: 'render-redirects',
    hooks: {
      'astro:build:done': async ({ dir, pages, logger }) => {
        const outDir = fileURLToPath(dir)
        const rules = []
        for (const page of pages) {
          // page.pathname examples with format:'file' → '', 'contact', 'service/landscaping'
          const route = page.pathname.replace(/\/+$/, '')
          if (route === '' || route === '404') continue
          rules.push(`/${route} /${route}.html 200`)
        }
        rules.sort()
        for (const [from, to] of LEGACY_301S) {
          rules.push(`${from} ${to} 301`)
        }
        const content = `${rules.join('\n')}\n`
        await writeFile(join(outDir, '_redirects'), content, 'utf8')
        logger.info(`wrote _redirects with ${rules.length} rules`)
      },
    },
  }
}
