import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import '../styles/landing.css'

type Svc = { tag: string; title: string; desc: string; k1: string; k1s: string; k2: string; k2s: string; link: string }
type Step = { n: string; t: string; d: string }
type Item = { t: string; d: string }
type Faq = { q: string; a: string }
type Net = { b: string; t: string; i: string }
type Pair = { k: string; v: string }

/* 이미지·URL 은 언어와 무관하므로 코드에 고정 */
const SVC_META = [
    { img: '/image/site_aboutkeyword.webp', url: 'www.aboutkeyword.com', href: 'https://www.aboutkeyword.com' },
    { img: null, url: '', href: '/services' },
    { img: '/image/site_sidehustle.webp', url: 'sidehustle.kr', href: 'https://sidehustle.kr' },
    { img: '/image/site_koreafy.webp', url: 'koreafy.net', href: 'https://koreafy.net' },
    { img: '/image/site_fundy.webp', url: 'fundy.ai.kr', href: 'https://fundy.ai.kr' },
    { img: '/image/site_tossgpt.webp', url: 'tossgpt.online', href: 'https://tossgpt.online' },
]

export default function Home() {
    const { t } = useTranslation()
    const arr = <T,>(key: string) => t(key, { returnObjects: true }) as unknown as T[]

    const ticks = arr<string>('home2.ticks')
    const stats = arr<{ v: string; l: string }>('home2.stats')
    const svcs = arr<Svc>('home2.svc')
    const net = arr<Net>('home2.net')
    const steps = arr<Step>('home2.steps')
    const whys = arr<Item>('home2.why.items')
    const faqs = arr<Faq>('home2.faq.items')
    const contact = arr<Pair>('home2.cta.contact')

    return (
        <div className="landing">
            {/* ── 1. Hero ─────────────────────────────── */}
            <section className="hero">
                <img className="hero-photo" src="/image/hopeful_sky.webp" alt="" />
                <div className="wrap hero-grid">
                    <div>
                        <div className="eyebrow">{t('home2.hero.eyebrow')}</div>
                        <h1>
                            {t('home2.hero.h1a')}
                            <span className="accent">{t('home2.hero.h1accent')}</span>
                            <br />
                            {t('home2.hero.h1b')}
                        </h1>
                        <p className="lead">{t('home2.hero.lead')}</p>
                        <div className="cta-row">
                            <a className="btn" href="#services">
                                {t('home2.hero.cta1')}
                            </a>
                            <Link className="link-u" to="/about">
                                {t('home2.hero.cta2')}
                            </Link>
                        </div>
                        <div className="ticks">
                            {ticks.map((x) => (
                                <span key={x}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                    {x}
                                </span>
                            ))}
                        </div>
                        <div className="micro">{t('home2.hero.micro')}</div>
                    </div>

                    <div className="visual">
                        <div className="pill p1">
                            <b>{t('home2.hero.pill1b')}</b> {t('home2.hero.pill1t')}
                        </div>
                        <div className="pill p2">
                            <b>{t('home2.hero.pill2b')}</b> {t('home2.hero.pill2t')}
                        </div>
                        <div className="shot">
                            <div className="chrome">
                                <i className="dot" />
                                <i className="dot" />
                                <i className="dot" />
                                <span className="url">www.aboutkeyword.com</span>
                            </div>
                            <img src="/image/site_aboutkeyword.webp" alt="어바웃키워드" />
                        </div>
                        <div className="float">
                            <div className="chrome">
                                <i className="dot" />
                                <i className="dot" />
                                <i className="dot" />
                                <span className="url">koreafy.net</span>
                            </div>
                            <img src="/image/site_koreafy.webp" alt="코리아파이" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── 2. 숫자 밴드 ─────────────────────────── */}
            <section className="band">
                <div className="wrap">
                    <div className="stats">
                        {stats.map((s) => (
                            <div className="stat" key={s.l}>
                                <b>{s.v}</b>
                                <span>{s.l}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 3. 서비스 5종 상세 ───────────────────── */}
            <section className="sec" id="services">
                <div className="wrap">
                    <div className="sec-head">
                        <div className="eyebrow">{t('home2.svcHead.eyebrow')}</div>
                        <h2>
                            {t('home2.svcHead.titleA')}
                            <br />
                            {t('home2.svcHead.titleB')}
                        </h2>
                        <p className="sub">{t('home2.svcHead.sub')}</p>
                    </div>

                    <div className="svc-list">
                        {svcs.map((s, i) => {
                            const meta = SVC_META[i]
                            const external = meta.href.startsWith('http')
                            return (
                                <article className={'svc' + (i % 2 === 1 ? ' flip' : '')} key={s.title}>
                                    <div className="svc-media">
                                        {meta.img ? (
                                            <div className="svc-shot">
                                                <div className="chrome">
                                                    <i className="dot" />
                                                    <i className="dot" />
                                                    <i className="dot" />
                                                    <span className="url">{meta.url}</span>
                                                </div>
                                                <img src={meta.img} alt={s.title} loading="lazy" />
                                            </div>
                                        ) : (
                                            <div className="net">
                                                {net.map((n) => (
                                                    <div className="net-card" key={n.b}>
                                                        <b>{n.b}</b>
                                                        <span>{n.t}</span>
                                                        <i>{n.i}</i>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                    <div className="svc-body">
                                        <div className="svc-tag">{s.tag}</div>
                                        <h3>{s.title}</h3>
                                        <p className="desc">{s.desc}</p>
                                        <div className="kpis">
                                            <div className="kpi">
                                                <b>{s.k1}</b>
                                                <span>{s.k1s}</span>
                                            </div>
                                            <div className="kpi">
                                                <b>{s.k2}</b>
                                                <span>{s.k2s}</span>
                                            </div>
                                        </div>
                                        {external ? (
                                            <a className="more" href={meta.href} target="_blank" rel="noopener noreferrer">
                                                {s.link} →
                                            </a>
                                        ) : (
                                            <Link className="more" to={meta.href}>
                                                {s.link} →
                                            </Link>
                                        )}
                                    </div>
                                </article>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* ── 4. 운영 방식 4단계 ───────────────────── */}
            <section className="band" id="how">
                <div className="wrap">
                    <div className="sec-head">
                        <div className="eyebrow">{t('home2.how.eyebrow')}</div>
                        <h2>{t('home2.how.title')}</h2>
                        <p className="sub">{t('home2.how.sub')}</p>
                    </div>
                    <div className="steps">
                        {steps.map((s) => (
                            <div className="step" key={s.n}>
                                <div className="n">{s.n}</div>
                                <h3>{s.t}</h3>
                                <p>{s.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 5. 왜 리드메타인가 ───────────────────── */}
            <section className="sec">
                <div className="wrap">
                    <div className="sec-head">
                        <div className="eyebrow">{t('home2.why.eyebrow')}</div>
                        <h2>{t('home2.why.title')}</h2>
                        <p className="sub">{t('home2.why.sub')}</p>
                    </div>
                    <div className="grid3" style={{ marginTop: 44 }}>
                        {whys.map((w) => (
                            <div className="card" key={w.t}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                    <path d="M20 6L9 17l-5-5" />
                                </svg>
                                <h3>{w.t}</h3>
                                <p>{w.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 6. FAQ ──────────────────────────────── */}
            <section className="sec" id="faq" style={{ borderTop: '1px solid var(--line)' }}>
                <div className="wrap">
                    <div className="sec-head">
                        <div className="eyebrow">{t('home2.faq.eyebrow')}</div>
                        <h2>{t('home2.faq.title')}</h2>
                        <p className="sub">{t('home2.faq.sub')}</p>
                    </div>
                    <div className="faq">
                        {faqs.map((f, i) => (
                            <details key={f.q} open={i === 0}>
                                <summary>{f.q}</summary>
                                <p>{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 7. 최종 CTA ─────────────────────────── */}
            <section className="cta" id="contact">
                <div className="wrap">
                    <h2>{t('home2.cta.title')}</h2>
                    <p>{t('home2.cta.sub')}</p>
                    <div className="cta-row">
                        <a className="btn dark" href="#services">
                            {t('home2.cta.b1')}
                        </a>
                        <Link className="link-u" to="/contact">
                            {t('home2.cta.b2')}
                        </Link>
                    </div>
                    <div className="contact">
                        {contact.map((c) => (
                            <span key={c.k}>
                                {c.k} <b>{c.v}</b>
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
