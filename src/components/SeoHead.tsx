import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import site from '../seo/routes.json'

const SITE_URL = site.siteUrl
const OG_IMAGE = `${SITE_URL}/image/og_leadmeta.jpg`
const LOGO_URL = `${SITE_URL}/image/LeadMeta_logo.webp`

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
    if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
    }
    el.setAttribute('content', content)
}

const upsertLink = (rel: string, href: string) => {
    let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
    if (!el) {
        el = document.createElement('link')
        el.setAttribute('rel', rel)
        document.head.appendChild(el)
    }
    el.setAttribute('href', href)
}

/**
 * 경로·언어가 바뀔 때마다 <head>의 title/description/canonical/OG/Twitter/JSON-LD를 갱신한다.
 * 메타 문구는 로케일 파일(seo.<key>.title / .desc)이 단일 출처, 경로 목록은 src/seo/routes.json.
 */
const SeoHead = () => {
    const { pathname } = useLocation()
    const { t, i18n } = useTranslation()
    const lang = i18n.language.split('-')[0] === 'en' ? 'en' : 'ko'

    useEffect(() => {
        const path = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/'
        const route = site.routes.find((r) => r.path === path) ?? site.routes[0]
        if (!route) return

        const title = t(`seo.${route.key}.title`)
        const description = t(`seo.${route.key}.desc`)
        const url = `${SITE_URL}${route.path === '/' ? '/' : route.path}`

        document.title = title
        upsertMeta('name', 'description', description)
        upsertMeta('name', 'robots', 'index,follow,max-image-preview:large')
        upsertMeta('property', 'og:type', 'website')
        upsertMeta('property', 'og:site_name', 'LeadMeta')
        upsertMeta('property', 'og:title', title)
        upsertMeta('property', 'og:description', description)
        upsertMeta('property', 'og:url', url)
        upsertMeta('property', 'og:image', OG_IMAGE)
        upsertMeta('property', 'og:image:width', '1200')
        upsertMeta('property', 'og:image:height', '630')
        upsertMeta('property', 'og:locale', lang === 'ko' ? 'ko_KR' : 'en_US')
        upsertMeta('name', 'twitter:card', 'summary_large_image')
        upsertMeta('name', 'twitter:title', title)
        upsertMeta('name', 'twitter:description', description)
        upsertMeta('name', 'twitter:image', OG_IMAGE)
        upsertLink('canonical', url)

        const graph = {
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': 'Organization',
                    '@id': `${SITE_URL}/#organization`,
                    name: 'LeadMeta',
                    alternateName: '리드메타',
                    url: SITE_URL,
                    logo: LOGO_URL,
                },
                {
                    '@type': 'WebSite',
                    '@id': `${SITE_URL}/#website`,
                    url: SITE_URL,
                    name: 'LeadMeta',
                    inLanguage: lang === 'ko' ? 'ko-KR' : 'en',
                    publisher: { '@id': `${SITE_URL}/#organization` },
                },
                {
                    '@type': 'WebPage',
                    '@id': `${url}#webpage`,
                    url,
                    name: title,
                    description,
                    inLanguage: lang === 'ko' ? 'ko-KR' : 'en',
                    isPartOf: { '@id': `${SITE_URL}/#website` },
                },
            ],
        }

        let script = document.getElementById('ld-json') as HTMLScriptElement | null
        if (!script) {
            script = document.createElement('script')
            script.id = 'ld-json'
            script.type = 'application/ld+json'
            document.head.appendChild(script)
        }
        script.textContent = JSON.stringify(graph)
    }, [pathname, lang, t])

    return null
}

export default SeoHead
