import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import '../styles/landing.css'
import '../styles/motion.css'

type Item = { key: string; href: string; external: boolean; img: string | null }
type Cat = { name: string; desc: string }

const Check = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round">
        <path d="M4 12.5l5.2 5.2L20 6.5" />
    </svg>
)

const Arrow = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
)


/* ── 서비스 첫 화면: 도형 위성 ──
   큰 도형이 도는 게 아니라, 궤도 위의 '점'들이 각기 다른 도형으로 바뀌어 돈다.
   작은 원·링·삼각형·사각형이 서로 다른 반지름·속도·방향으로 흩어져 돌고,
   가운데에는 얇은 호 두 개만 남긴다. 모두 CSS 회전이라 잉크가 또렷하다. */
type Sat = {
    rp: number // 궤도 반지름(%)
    s: number // 크기(px)
    sh: 'dot' | 'ring' | 'tri' | 'sq'
    dur: number // 한 바퀴(초)
    dir: 1 | -1
    ph: number // 시작 위상 0~1
    ac?: boolean // 액센트(주황)
}

const SATS: Sat[] = [
    { rp: 9, s: 12, sh: 'dot', dur: 22, dir: 1, ph: 0.1 },
    { rp: 12, s: 9, sh: 'ring', dur: 26, dir: -1, ph: 0.72 },
    { rp: 14, s: 16, sh: 'tri', dur: 30, dir: 1, ph: 0.35, ac: true },
    { rp: 16, s: 11, sh: 'ring', dur: 24, dir: 1, ph: 0.58 },
    { rp: 18, s: 8, sh: 'dot', dur: 20, dir: -1, ph: 0.15, ac: true },
    { rp: 20, s: 19, sh: 'sq', dur: 34, dir: 1, ph: 0.8 },
    { rp: 22, s: 12, sh: 'ring', dur: 28, dir: -1, ph: 0.42 },
    { rp: 24, s: 15, sh: 'tri', dur: 38, dir: 1, ph: 0.05 },
    { rp: 25, s: 7, sh: 'dot', dur: 18, dir: -1, ph: 0.66, ac: true },
    { rp: 27, s: 22, sh: 'ring', dur: 46, dir: -1, ph: 0.22 },
    { rp: 29, s: 11, sh: 'dot', dur: 32, dir: 1, ph: 0.9 },
    { rp: 30, s: 18, sh: 'tri', dur: 42, dir: -1, ph: 0.48 },
    { rp: 32, s: 9, sh: 'sq', dur: 36, dir: 1, ph: 0.12, ac: true },
    { rp: 33, s: 14, sh: 'ring', dur: 52, dir: 1, ph: 0.7 },
    { rp: 35, s: 8, sh: 'dot', dur: 40, dir: -1, ph: 0.3 },
    { rp: 36, s: 20, sh: 'tri', dur: 58, dir: 1, ph: 0.85 },
    { rp: 38, s: 12, sh: 'ring', dur: 64, dir: -1, ph: 0.4, ac: true },
    { rp: 37, s: 7, sh: 'dot', dur: 30, dir: 1, ph: 0.6 },
    { rp: 28, s: 8, sh: 'tri', dur: 24, dir: 1, ph: 0.95 },
    { rp: 21, s: 7, sh: 'ring', dur: 19, dir: -1, ph: 0.25 },
    { rp: 31, s: 9, sh: 'ring', dur: 44, dir: -1, ph: 0.55 },
    { rp: 34, s: 11, sh: 'dot', dur: 48, dir: 1, ph: 0.2, ac: true },
    { rp: 26, s: 8, sh: 'sq', dur: 29, dir: -1, ph: 0.88 },
    { rp: 23, s: 14, sh: 'ring', dur: 33, dir: 1, ph: 0.03 },
]

const Shape = ({ sh }: { sh: Sat['sh'] }) => {
    if (sh === 'dot')
        return (
            <svg viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="6" fill="currentColor" />
            </svg>
        )
    if (sh === 'ring')
        return (
            <svg viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
        )
    if (sh === 'tri')
        return (
            <svg viewBox="0 0 20 20">
                <polygon points="10,3 17.4,16.6 2.6,16.6" fill="none" stroke="currentColor" strokeWidth="2.2" />
            </svg>
        )
    return (
        <svg viewBox="0 0 20 20">
            <rect x="4.2" y="4.2" width="11.6" height="11.6" fill="none" stroke="currentColor" strokeWidth="2.2" />
        </svg>
    )
}

const ServiceStage = () => (
    <div className="sv-orrery" aria-hidden="true">
        {/* 가운데 얇은 호 — 참고 이미지의 깨진 원 두 겹 */}
        <div className="orr-arcs">
            <svg viewBox="0 0 400 400" fill="none">
                <circle
                    cx="200"
                    cy="200"
                    r="74"
                    stroke="rgba(19,20,24,.2)"
                    strokeWidth="1.1"
                    strokeDasharray="150 60 40 215"
                    strokeDashoffset="30"
                />
                <circle
                    cx="200"
                    cy="200"
                    r="86"
                    stroke="rgba(19,20,24,.13)"
                    strokeWidth="1"
                    strokeDasharray="90 300 180 90"
                    strokeDashoffset="-70"
                />
            </svg>
        </div>

        {/* 궤도 안내선 — 점들이 어느 궤도를 도는지 보이게 */}
        <div className="orr-orbit" style={{ '--rr': '18%' } as CSSProperties} />
        <div className="orr-orbit" style={{ '--rr': '34%' } as CSSProperties} />

        {SATS.map((sat, i) => (
            <div
                key={i}
                className={`orbit${sat.dir < 0 ? ' rev' : ''}`}
                style={{ '--dur': `${sat.dur}s`, '--delay': `${(-sat.ph * sat.dur).toFixed(2)}s` } as CSSProperties}
            >
                <span
                    className={`sat${sat.ac ? ' ac' : ''}`}
                    style={{ '--rp': `${sat.rp}%`, '--sz': `${sat.s}px` } as CSSProperties}
                >
                    <Shape sh={sat.sh} />
                </span>
            </div>
        ))}
    </div>
)

export default function Services() {
    const { t } = useTranslation()

    // 서비스 6종 — 이미지/링크는 언어와 무관한 자산이므로 코드에 고정
    const SVC: Item[] = [
        { key: 's1', href: 'https://www.aboutkeyword.com', external: true, img: '/image/site_aboutkeyword.webp' },
        { key: 's2', href: '/services/blog-network', external: false, img: null },
        { key: 's3', href: 'https://sidehustle.kr', external: true, img: '/image/site_sidehustle.webp' },
        { key: 's4', href: 'https://koreafy.net', external: true, img: '/image/site_koreafy.webp' },
        { key: 's5', href: 'https://fundy.ai.kr', external: true, img: '/image/site_fundy.webp' },
        { key: 's6', href: 'https://tossgpt.online', external: true, img: '/image/site_tossgpt.webp' },
    ]

    const cats: Cat[] = ['ecommerce', 'finance', 'dev', 'profit', 'tech', 'marketing'].map((k) => ({
        name: t(`services.blog_${k}`),
        desc: t(`services.blog_${k}_desc`),
    }))

    const feats = (k: string) =>
        [1, 2, 3, 4, 5, 6].map((i) => t(`services.${k}_f${i}`)).filter((v) => v && !String(v).startsWith('services.'))

    const stats = (k: string) =>
        [1, 2, 3, 4]
            .map((i) => ({ v: t(`services.${k}_stat${i}`), l: t(`services.${k}_stat${i}_label`) }))
            .filter((s) => s.v && !String(s.v).startsWith('services.'))

    const plain = (html: string) => String(html).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&')

    return (
        <div className="landing">
            {/* ── 페이지 히어로 ──
                다른 페이지는 사진/표로 시작하지만, 서비스는 움직이는 화면으로 시작한다. */}
            <section className="sv-stage">
                <ServiceStage />
                <div className="sv-glow" aria-hidden />
                <div className="sv-grain" aria-hidden />
                <div className="wrap">
                    <span className="sv-kicker">
                        <i aria-hidden />
                        {t('services.subtitle')}
                    </span>
                    <h1 className="sv-title">
                        <span>
                            <span>{t('services.title1')}</span>
                        </span>
                        <span>
                            <span className="accent">{t('services.title2')}</span>
                        </span>
                    </h1>
                    <p className="sv-lede">{t('services.desc')}</p>
                    <div className="sv-cta">
                        <Link to="/contact" className="btn dark">
                            {t('services.cta_contact')}
                        </Link>
                        <a href="#svc" className="link-u">
                            {t('services.count_link')}
                        </a>
                    </div>
                    <div className="sv-meta">
                        {(t('services.stage_meta', { returnObjects: true }) as unknown as string[]).map((m) => {
                            const [v, ...rest] = String(m).split('|')
                            return (
                                <div key={m}>
                                    <b>{v}</b>
                                    <span>{rest.join('|')}</span>
                                </div>
                            )
                        })}
                    </div>
                </div>
                <div className="sv-strip" aria-hidden>
                    <div className="sv-track">
                        {[0, 1].map((pass) => (
                            <span key={pass} style={{ display: 'contents' }}>
                                {['aboutkeyword', 'blog network', 'sidehustle', 'koreafy', 'fundy', 'toolbox'].map((n, i) => (
                                    <span key={n + pass}>
                                        <b>{n}</b>
                                        <em> / </em>
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                ))}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── 서비스 5종 ── */}
            <section className="sec" id="svc">
                <div className="wrap">
                    <div className="svc-list">
                        {SVC.map((s, i) => {
                            const f = feats(s.key)
                            const st = stats(s.key)
                            const fallback = stats(s.key).length
                                ? []
                                : [1, 2].map((n) => ({
                                      v: t(`home2.svc.${i}.k${n}`),
                                      l: t(`home2.svc.${i}.k${n}s`),
                                  }))
                            const note = t(`services.${s.key}_stat_note`)
                            const body = (
                                <div className="svc-body" key="b">
                                    <span className="svc-tag">{t(`services.${s.key}_label`)}</span>
                                    <h3>{t(`services.${s.key}_title`)}</h3>
                                    <p className="desc">{plain(t(`services.${s.key}_desc`))}</p>
                                    {f.length > 0 && (
                                        <ul className="feats">
                                            {f.map((v) => (
                                                <li key={v}>
                                                    <Check />
                                                    {v}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    {(st.length > 0 || fallback.length > 0) && (
                                        <div className="kpis">
                                            {(st.length > 0 ? st : fallback).map((v) => (
                                                <div className="kpi" key={v.l}>
                                                    <b>{v.v}</b>
                                                    <span>{v.l}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    {note && !String(note).startsWith('services.') && <p className="svc-note">{note}</p>}
                                    {s.external ? (
                                        <a className="more" href={s.href} target="_blank" rel="noopener noreferrer">
                                            {t(`services.${s.key}_cta`)}
                                            <Arrow />
                                        </a>
                                    ) : (
                                        <Link className="more" to={s.href}>
                                            {t(`services.${s.key}_cta`)}
                                            <Arrow />
                                        </Link>
                                    )}
                                </div>
                            )
                            const media = (
                                <div className="svc-media" key="m">
                                    {s.img ? (
                                        <div className="svc-shot">
                                            <div className="chrome">
                                                <span className="dot" />
                                                <span className="dot" />
                                                <span className="dot" />
                                                <span className="url">{new URL(s.href, 'https://leadmeta.xyz').host}</span>
                                            </div>
                                            <img src={s.img} alt={t(`services.${s.key}_title`)} loading="lazy" />
                                        </div>
                                    ) : (
                                        <div className="catgrid">
                                            {cats.map((c) => (
                                                <div className="cat-card" key={c.name}>
                                                    <b>{c.name}</b>
                                                    <span>{c.desc}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )
                            return (
                                <article className={'svc' + (i % 2 === 1 ? ' flip' : '')} key={s.key}>
                                    {i % 2 === 1 ? [media, body] : [media, body]}
                                </article>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* ── 마무리 CTA ── */}
            <section className="cta">
                <div className="wrap">
                    <h2>{t('home2.cta.title')}</h2>
                    <p>{t('home2.cta.sub')}</p>
                    <div className="cta-row">
                        <Link to="/contact" className="btn dark">
                            {t('home2.cta.b2')}
                        </Link>
                        <Link to="/" className="link-u">
                            {t('home2.cta.b1')}
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
