import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..')
const dist = resolve(root, 'dist')
const site = JSON.parse(readFileSync(resolve(root, 'src/seo/routes.json'), 'utf8'))
const ko = JSON.parse(readFileSync(resolve(root, 'src/locales/ko/translation.json'), 'utf8'))
const en = JSON.parse(readFileSync(resolve(root, 'src/locales/en/translation.json'), 'utf8'))

if (!existsSync(dist)) {
    console.error('[routes] dist/ 가 없습니다. vite build 를 먼저 실행하세요.')
    process.exit(1)
}

const shell = readFileSync(resolve(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const seoOf = (locale, key) => locale?.seo?.[key] ?? null

const withMeta = (html, { title, desc, url }) => {
    let out = html
    out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    out = out.replace(/<meta name="description" content="[\s\S]*?"\s*\/?>/, `<meta name="description" content="${esc(desc)}" />`)
    out = out.replace(/<link rel="canonical" href="[\s\S]*?"\s*\/?>/, `<link rel="canonical" href="${esc(url)}" />`)
    out = out.replace(/<meta property="og:title" content="[\s\S]*?"\s*\/?>/, `<meta property="og:title" content="${esc(title)}" />`)
    out = out.replace(/<meta property="og:description" content="[\s\S]*?"\s*\/?>/, `<meta property="og:description" content="${esc(desc)}" />`)
    out = out.replace(/<meta property="og:url" content="[\s\S]*?"\s*\/?>/, `<meta property="og:url" content="${esc(url)}" />`)
    out = out.replace(/<meta name="twitter:title" content="[\s\S]*?"\s*\/?>/, `<meta name="twitter:title" content="${esc(title)}" />`)
    out = out.replace(/<meta name="twitter:description" content="[\s\S]*?"\s*\/?>/, `<meta name="twitter:description" content="${esc(desc)}" />`)
    return out
}

let written = 0
for (const route of site.routes) {
    if (route.path === '/') continue
    const koMeta = seoOf(ko, route.key)
    const enMeta = seoOf(en, route.key)
    if (!koMeta?.title || !koMeta?.desc) {
        console.warn(`[routes] seo.${route.key} 문구가 없어 건너뜁니다.`)
        continue
    }
    const url = `${site.siteUrl}${route.path}`
    const html = withMeta(shell, { title: koMeta.title, desc: koMeta.desc, url })
    const target = resolve(dist, `.${route.path}.html`)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, html, 'utf8')
    written += 1
    if (enMeta?.title) console.log(`[routes] ${route.path} (en: ${enMeta.title.slice(0, 40)}…)`)
}

console.log(`[routes] ${written}개 경로 HTML 생성 완료`)
