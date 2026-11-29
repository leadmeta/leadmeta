import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import '../styles/landing.css'
import '../styles/brand.css'

type Item = { t: string; d: string; n?: string; k?: string }

const Arrow = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
)

const Check = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round">
        <path d="M4 12.5l5.2 5.2L20 6.5" />
    </svg>
)

/* 제품은 언어와 무관한 자산이므로 코드에 고정 (서비스 페이지와 같은 순서) */
const PRODUCTS = [
    { href: 'https://www.aboutkeyword.com', img: '/image/site_aboutkeyword.webp', host: 'aboutkeyword.com' },
    { href: 'https://sidehustle.kr', img: '/image/site_sidehustle.webp', host: 'sidehustle.kr' },
    { href: 'https://koreafy.net', img: '/image/site_koreafy.webp', host: 'koreafy.net' },
    { href: 'https://fundy.ai.kr', img: '/image/site_fundy.webp', host: 'fundy.ai.kr' },
    { href: '/services/blog-network', img: null, host: 'blog network' },
    { href: 'https://tossgpt.online', img: '/image/site_tossgpt.webp', host: 'tossgpt.online' },
]

export default function About() {
    const { t } = useTranslation()
    const arr = <T,>(key: string) => t(key, { returnObjects: true }) as unknown as T[]

    const kpis = arr<{ v: string; l: string }>('about.kpis')
    const flow = arr<Item>('about.flow.items')
    const principles = arr<Item>('about.principles.items')
    const work = arr<Item>('about.work.items')
    const direction = arr<Item>('about.direction.items')
    const productNames = arr<string>('about.products.items')

    return (
        <div className="landing">
            {/* ── 히어로: 회사 이미지 + 철학 ──
                서비스는 '움직임', 블로그는 '숫자'로 시작한다면
                회사소개는 '공간의 사진'으로 시작해 결을 분명히 나눈다. */}
            <section className="ab-hq">
                <div className="ab-hq-media">
                    <img src="/image/company_campus.webp" alt={t('about.hq_alt')} fetchPriority="high" />
                    <span className="ab-hq-tag">{t('about.hq_tag')}</span>
                </div>
                <div className="ab-hq-panel">
                    <span className="b-eyebrow">{t('about.eyebrow')}</span>
                    <h1>
                        {t('about.h1a')}
                        <br />
                        <em>{t('about.h1b')}</em>
                    </h1>
                    <p className="b-lede">{t('about.lead')}</p>
                    <div className="b-hero-cta">
                        <Link to="/services" className="btn dark">
                            {t('about.cta.primary')}
                            <Arrow />
                        </Link>
                        <Link to="/contact" className="link-u">
                            {t('about.cta.b1')}
                        </Link>
                    </div>

                    <div className="ab-kpis">
                        {kpis.map((k) => (
                            <div key={k.l}>
                                <b>{k.v}</b>
                                <span>{k.l}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 소개: 문장 + 콜라주 ── */}
            <section className="b-sec">
                <div className="wrap">
                    <div className="b-intro">
                        <div>
                            <span className="b-eyebrow">{t('about.intro.eyebrow')}</span>
                            <h2>{t('about.intro.title')}</h2>
                            <p className="strong">{t('about.intro.p1')}</p>
                            <p>{t('about.intro.p2')}</p>
                        </div>
                        <div className="b-collage">
                            <div className="panel" />
                            <span className="badge">{t('about.collage_badge')}</span>
                            <div className="shot-a">
                                <div className="chrome">
                                    <span className="dot" />
                                    <span className="dot" />
                                    <span className="dot" />
                                    <span className="url">tossgpt.online</span>
                                </div>
                                <img src="/image/site_tossgpt.webp" alt="" loading="lazy" />
                            </div>
                            <div className="shot-b">
                                <div className="chrome">
                                    <span className="dot" />
                                    <span className="dot" />
                                    <span className="dot" />
                                    <span className="url">aboutkeyword.com</span>
                                </div>
                                <img src="/image/site_aboutkeyword.webp" alt="" loading="lazy" />
                            </div>
                            <div className="chip">
                                <b>3</b>
                                <span>{t('about.collage_chip')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 기준 4 ── */}
            <section className="b-sec tint">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">{t('about.flow.eyebrow')}</span>
                        <h2>{t('about.flow.title')}</h2>
                        <p className="sub">{t('about.flow.sub')}</p>
                    </div>
                    <div className="b-flow">
                        {flow.map((f, i) => (
                            <div key={f.t}>
                                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{f.t}</h3>
                                <p>{f.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 원칙 6 ── */}
            <section className="b-sec">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">PRINCIPLES</span>
                        <h2>{t('about.principles.title')}</h2>
                        <p className="sub">{t('about.principles.sub')}</p>
                    </div>
                    <div className="b-principles">
                        {principles.map((p, i) => (
                            <div key={p.t}>
                                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{p.t}</h3>
                                <p>{p.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 워라밸: 운영 방식 ── */}
            <section className="b-sec tint">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">WORK STYLE</span>
                        <h2>{t('about.work.title')}</h2>
                        <p className="sub">{t('about.work.sub')}</p>
                    </div>
                    <div className="b-work">
                        {work.map((w) => (
                            <div key={w.t}>
                                <h3>{w.t}</h3>
                                <p>{w.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 인용 밴드 ── */}
            <section className="b-quoteband">
                <div className="wrap">
                    <div className="qmark" aria-hidden>
                        “
                    </div>
                    <blockquote>{t('about.work.quote')}</blockquote>
                    <p className="by">{t('about.work.quoteBy')}</p>
                </div>
            </section>

            {/* ── 방향 3 ── */}
            <section className="b-sec">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">NEXT 3 YEARS</span>
                        <h2>{t('about.direction.title')}</h2>
                        <p className="sub">{t('about.direction.sub')}</p>
                    </div>
                    <div className="b-direction">
                        {direction.map((d, i) => (
                            <div key={d.t}>
                                <div className="arrow">
                                    <span>{String(i + 1).padStart(2, '0')}</span>
                                    <Arrow />
                                </div>
                                <h3>{d.t}</h3>
                                <p>{d.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 서비스 스트립 ── */}
            <section className="b-sec tint">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">PRODUCTS</span>
                        <h2>{t('about.products.title')}</h2>
                        <p className="sub">{t('about.products.sub')}</p>
                    </div>
                    <div className="b-logos">
                        {PRODUCTS.map((p, i) =>
                            p.img ? (
                                <a key={p.host} href={p.href} target="_blank" rel="noopener noreferrer">
                                    <b>{productNames[i]}</b>
                                    <span>{p.host}</span>
                                </a>
                            ) : (
                                <Link key={p.host} to={p.href}>
                                    <b>{productNames[i]}</b>
                                    <span>{p.host}</span>
                                </Link>
                            )
                        )}
                    </div>
                    <div style={{ marginTop: 30 }}>
                        <Link to="/services" className="link-u">
                            {t('about.products.cta')} →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── 마무리 CTA ── */}
            <section className="cta">
                <div className="wrap">
                    <h2>{t('about.cta.title')}</h2>
                    <p>{t('about.cta.sub')}</p>
                    <div className="cta-row">
                        <Link to="/contact" className="btn dark">
                            {t('about.cta.b1')}
                        </Link>
                        <a href="https://dev.leadmeta.xyz" target="_blank" rel="noopener noreferrer" className="link-u">
                            {t('about.cta.b2')} →
                        </a>
                    </div>
                    <div className="ticks">
                        <span>
                            <Check />
                            dev@leadmeta.xyz
                        </span>
                        <span>
                            <Check />
                            leadmeta.xyz
                        </span>
                    </div>
                </div>
            </section>
        </div>
    )
}
