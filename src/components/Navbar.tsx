import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import '../styles/nav.css'

export default function Navbar() {
    const { t, i18n } = useTranslation()
    const [isOpen, setIsOpen] = useState(false)
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false)
    const langMenuRef = useRef<HTMLDivElement>(null)
    const location = useLocation()

    const navLinks = [
        { to: '/about', label: t('nav.about') },
        { to: '/services', label: t('nav.services') },
        { to: '/services/blog-network', label: t('nav.blog') },
        { to: '/contact', label: t('nav.contact') },
    ]

    useEffect(() => {
        setIsOpen(false)
        setIsLangMenuOpen(false)
    }, [location])

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
                setIsLangMenuOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const isEn = i18n.language.startsWith('en')
    const changeLanguage = (lang: string) => {
        i18n.changeLanguage(lang)
        setIsLangMenuOpen(false)
    }
    const isActive = (to: string) =>
        to === '/' ? location.pathname === '/' : location.pathname === to || location.pathname.startsWith(to + '/')

    return (
        <nav className="lm-nav">
            <div className="lm-nav-in">
                <Link to="/" className="lm-brand" aria-label="LEADMETA">
                    <img src="/image/LeadMeta_logo.webp" alt="LEADMETA" />
                </Link>

                <div className="lm-links">
                    {navLinks.map((link) => (
                        <Link key={link.to} to={link.to} className={isActive(link.to) ? 'on' : ''}>
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="lm-right">
                    <div className="lm-lang" ref={langMenuRef}>
                        <button
                            type="button"
                            className="lm-lang-btn"
                            aria-expanded={isLangMenuOpen}
                            aria-label={t('nav.language_select')}
                            onClick={() => setIsLangMenuOpen((v) => !v)}
                        >
                            <svg className="globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7}>
                                <circle cx="12" cy="12" r="9" />
                                <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
                            </svg>
                            {isEn ? 'EN' : 'KO'}
                            <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}>
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </button>

                        {isLangMenuOpen && (
                            <div className="lm-menu">
                                <button type="button" className={!isEn ? 'on' : ''} onClick={() => changeLanguage('ko')}>
                                    {t('nav.lang_ko')}
                                    {!isEn && <span>✓</span>}
                                </button>
                                <button type="button" className={isEn ? 'on' : ''} onClick={() => changeLanguage('en')}>
                                    English
                                    {isEn && <span>✓</span>}
                                </button>
                            </div>
                        )}
                    </div>

                    <button
                        type="button"
                        className="lm-burger"
                        aria-label={t('nav.menu_toggle')}
                        onClick={() => setIsOpen((v) => !v)}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
                        </svg>
                    </button>
                </div>
            </div>

            <div className={'lm-drawer' + (isOpen ? ' open' : '')}>
                {navLinks.map((link) => (
                    <Link key={link.to} to={link.to} className={isActive(link.to) ? 'on' : ''}>
                        {link.label}
                    </Link>
                ))}
                <div className="row">
                    <button type="button" className={!isEn ? 'on' : ''} onClick={() => changeLanguage('ko')}>
                        {t('nav.lang_ko')}
                    </button>
                    <button type="button" className={isEn ? 'on' : ''} onClick={() => changeLanguage('en')}>
                        English
                    </button>
                </div>
            </div>
        </nav>
    )
}
