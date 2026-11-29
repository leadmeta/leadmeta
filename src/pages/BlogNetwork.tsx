import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import '../styles/landing.css'
import '../styles/brand.css'

type Item = { t: string; d: string }
type Market = { v: string; l: string; d: string; src: string }
type Step = { n: string; t: string; d: string }
type Group = { name: string; note: string; sites: { n: string; t: string }[] }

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

const AssetIcon = ({ i }: { i: number }) => {
    const paths = [
        'M4 7h16M4 12h16M4 17h10',
        'M12 6v12M7 9v6M17 9v6',
        'M4 18V9m5 9V5m5 13v-7m5 7V8',
        'M4 8l8-4 8 4-8 4-8-4zm0 4l8 4 8-4M4 16l8 4 8-4',
    ]
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
            <path d={paths[i % paths.length]} />
        </svg>
    )
}


export default function BlogNetwork() {
    const { t } = useTranslation()
    const arr = <T,>(key: string) => t(key, { returnObjects: true }) as unknown as T[]

    const stats = arr<{ v: string; l: string }>('blognet.stats')
    const market = arr<Market>('blognet.market.items')
    const shift = arr<Step>('blognet.shift.items')
    const assets = arr<Item>('blognet.assets.items')
    const groups = arr<Group>('blognet.network.groups')
    const steps = arr<Step>('blognet.ops.steps')
    const honest = arr<{ k: string; t: string; d: string }>('blognet.honest.items')
    const revenue = arr<{ t: string; tag: string; d: string }>('blognet.revenue.items')
    const risk = arr<Item>('blognet.risk.items')
    const partnerItems = arr<string>('blognet.partner.items')

    return (
        <div className="landing">
            {/* ── 히어로: 결론(숫자)부터 ──
                다른 페이지와 달리 '읽기'가 아니라 '확인'부터 시작한다. */}
            <section className="bn-desk">
                <div className="wrap">
                    <div className="bn-desk-top">
                        <div>
                            <span className="bn-kicker">{t('blognet.badge')}</span>
                            <h1>
                                {t('blognet.h1a')}
                                <br />
                                <span className="accent">{t('blognet.h1b')}</span>
                            </h1>
                        </div>
                        <p className="bn-desk-lead">{t('blognet.lead')}</p>
                    </div>

                    <div className="bn-tally">
                        {stats.map((s) => (
                            <div key={s.l}>
                                <b>{s.v}</b>
                                <span>{s.l}</span>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* ── 시장 ── */}
            <section className="b-sec">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">{t('blognet.market.eyebrow')}</span>
                        <h2>{t('blognet.market.title')}</h2>
                        <p className="sub">{t('blognet.market.sub')}</p>
                    </div>
                    <div className="bn-market">
                        {market.map((m) => (
                            <div key={m.l}>
                                <b>{m.v}</b>
                                <span className="lbl">{m.l}</span>
                                <p>{m.d}</p>
                                <span className="src">{m.src}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 대응 ── */}
            <section className="b-sec tint">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">{t('blognet.shift.eyebrow')}</span>
                        <h2>{t('blognet.shift.title')}</h2>
                        <p className="sub">{t('blognet.shift.sub')}</p>
                    </div>
                    <div className="bn-shift">
                        {shift.map((s) => (
                            <div key={s.n}>
                                <span className="n">{s.n}</span>
                                <h3>{s.t}</h3>
                                <p>{s.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 자산 ── */}
            <section className="b-sec">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">{t('blognet.assets.eyebrow')}</span>
                        <h2>{t('blognet.assets.title')}</h2>
                        <p className="sub">{t('blognet.assets.sub')}</p>
                    </div>
                    <div className="bn-assets">
                        {assets.map((a, i) => (
                            <div key={a.t}>
                                <span className="ic">
                                    <AssetIcon i={i} />
                                </span>
                                <div>
                                    <h3>{a.t}</h3>
                                    <p>{a.d}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 네트워크 3축 ── */}
            <section className="b-sec tint">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">{t('blognet.network.eyebrow')}</span>
                        <h2>{t('blognet.network.title')}</h2>
                        <p className="sub">{t('blognet.network.sub')}</p>
                    </div>
                    <div className="bn-grid">
                        {groups.map((g) => (
                            <div className="bn-col" key={g.name}>
                                <header>
                                    <b>{g.name}</b>
                                    <span>{g.note}</span>
                                </header>
                                <ul>
                                    {g.sites.map((s) => (
                                        <li key={s.n}>
                                            <b>{s.n}</b>
                                            <span>{s.t}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 운영 5단계 ── */}
            <section className="b-sec">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">{t('blognet.ops.eyebrow')}</span>
                        <h2>{t('blognet.ops.title')}</h2>
                        <p className="sub">{t('blognet.ops.sub')}</p>
                    </div>
                    <div className="bn-ops">
                        {steps.map((s) => (
                            <div key={s.n}>
                                <span className="dot" />
                                <span className="n">{s.n}</span>
                                <h3>{s.t}</h3>
                                <p>{s.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 약점(고치는 중) ── */}
            <section className="b-sec" style={{ background: '#FFFBF7', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">{t('blognet.honest.eyebrow')}</span>
                        <h2>{t('blognet.honest.title')}</h2>
                        <p className="sub">{t('blognet.honest.sub')}</p>
                    </div>
                    <div className="bn-honest">
                        {honest.map((h) => (
                            <div key={h.t}>
                                <span className="flag">FIXING</span>
                                <div className="k">{h.k}</div>
                                <h3>{h.t}</h3>
                                <p>{h.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 수익 구조 ── */}
            <section className="b-sec">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">{t('blognet.revenue.eyebrow')}</span>
                        <h2>{t('blognet.revenue.title')}</h2>
                        <p className="sub">{t('blognet.revenue.sub')}</p>
                    </div>
                    <div className="bn-rev">
                        {revenue.map((r) => (
                            <div key={r.t}>
                                <span className="tag">{r.tag}</span>
                                <h3>{r.t}</h3>
                                <p>{r.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 위험 ── */}
            <section className="b-sec tint">
                <div className="wrap">
                    <div className="b-head">
                        <span className="b-eyebrow">{t('blognet.risk.eyebrow')}</span>
                        <h2>{t('blognet.risk.title')}</h2>
                        <p className="sub">{t('blognet.risk.sub')}</p>
                    </div>
                    <div className="bn-risk">
                        {risk.map((r) => (
                            <div key={r.t}>
                                <h3>{r.t}</h3>
                                <p>{r.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 협업 ── */}
            <section className="bn-partner">
                <div className="wrap">
                    <div>
                        <span className="b-eyebrow on-dark">{t('blognet.partner.eyebrow')}</span>
                        <h2>{t('blognet.partner.title')}</h2>
                        <p className="sub">{t('blognet.partner.sub')}</p>
                        <Link to="/contact" className="btn dark">
                            {t('blognet.partner.cta')}
                            <Arrow />
                        </Link>
                        <p className="bn-src">{t('blognet.sources')}</p>
                    </div>
                    <ul>
                        {partnerItems.map((p) => (
                            <li key={p}>
                                <Check />
                                {p}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    )
}
