import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..')
const dist = resolve(root, 'dist')
const site = JSON.parse(readFileSync(resolve(root, 'src/seo/routes.json'), 'utf8'))

if (!existsSync(dist)) {
    console.error('[sitemap] dist/ 가 없습니다. vite build 를 먼저 실행하세요.')
    process.exit(1)
}
mkdirSync(dist, { recursive: true })

const lastmod = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10) // KST 기준
const urls = site.routes
    .map((r) => {
        const loc = `${site.siteUrl}${r.path === '/' ? '/' : r.path}`
        return [
            '  <url>',
            `    <loc>${loc}</loc>`,
            `    <lastmod>${lastmod}</lastmod>`,
            `    <changefreq>${r.changefreq}</changefreq>`,
            `    <priority>${r.priority}</priority>`,
            '  </url>',
        ].join('\n')
    })
    .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

writeFileSync(resolve(dist, 'sitemap.xml'), xml, 'utf8')
console.log(`[sitemap] dist/sitemap.xml — ${site.routes.length} URLs (lastmod ${lastmod})`)
