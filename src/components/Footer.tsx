import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
    const { t } = useTranslation()

    const footerLinks = {
        // 서비스 페이지(/services) 노출 순서와 동일하게 유지
        services: [
            { label: t('footer.brand_aboutkeyword'), href: 'https://www.aboutkeyword.com', external: true },
            { label: t('nav.blog'), to: '/services/blog-network' },
            { label: t('footer.brand_sidehustle'), href: 'https://sidehustle.kr', external: true },
            { label: t('footer.brand_koreafy'), href: 'https://koreafy.net', external: true },
            { label: t('footer.brand_fundy'), href: 'https://fundy.ai.kr', external: true },
            { label: t('footer.brand_tossgpt'), href: 'https://tossgpt.online', external: true },
        ],
        company: [
            { label: t('nav.about'), to: '/about' },
            { label: t('nav.contact'), to: '/contact' },
            // 개발 창구는 상단 메뉴가 아니라 푸터·문의 페이지에서만 노출
            { label: t('footer.dev'), href: 'https://dev.leadmeta.xyz', external: true },
        ],
        legal: [
            { label: t('footer.terms'), to: '/terms' },
            { label: t('footer.privacy'), to: '/privacy' },
        ],
    }

    return (
        <footer className="lm-foot">
            <div className="lm-foot-in">
                <div className="lm-foot-grid">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="lm-foot-brand">
                            <img src="/image/LeadMeta_logo.webp" alt="LeadMeta" />
                        </Link>
                        <p className="lm-foot-desc">{t('footer.description')}</p>
                    </div>

                    {/* Services */}
                    <div>
                        <h4>{t('footer.services')}</h4>
                        <ul>
                            {footerLinks.services.map((link) =>
                                'external' in link && link.external ? (
                                    <li key={link.label}>
                                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                                            {link.label}
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                                <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </a>
                                    </li>
                                ) : (
                                    <li key={link.label}>
                                        <Link to={link.to!}>{link.label}</Link>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4>{t('footer.company')}</h4>
                        <ul>
                            {footerLinks.company.map((link) =>
                                'external' in link && link.external ? (
                                    <li key={link.label}>
                                        <a href={link.href} target="_blank" rel="noopener noreferrer">
                                            {link.label}
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                                <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </a>
                                    </li>
                                ) : (
                                    <li key={link.label}>
                                        <Link to={link.to!}>{link.label}</Link>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4>{t('footer.legal')}</h4>
                        <ul>
                            {footerLinks.legal.map((link) => (
                                <li key={link.label}>
                                    <Link to={link.to}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="lm-foot-legal">
                    <p>{t('footer.company_legal')}</p>
                    <p>{t('footer.company_addr')}</p>
                </div>

                <div className="lm-foot-bot">
                    <p>
                        © {new Date().getFullYear()} LeadMeta. {t('footer.rights')}
                    </p>
                    <p>{t('footer.slogan')}</p>
                </div>
            </div>
        </footer>
    )
}
