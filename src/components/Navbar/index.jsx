import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLang } from '../../context/LangContext'
import './style.css'

export default function Navbar() {
  const navigate = useNavigate()
  const { lang, t, setLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const navLinks = [
    { href: '/#about',         label: t('about') },
    { href: '/#academics',     label: t('academics') },
    { href: '/#announcements', label: t('announcements') },
    { href: '/#contact',       label: t('contact') },
    { href: '/#services',      label: t('services') },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const LangToggle = ({ mobile }) => (
    <div className={`lang-toggle ${mobile ? 'lang-toggle-mobile' : ''}`}>
      <button
        className={`lang-btn ${lang === 'en' ? 'lang-active' : ''}`}
        onClick={() => setLang('en')}
      >EN</button>
      <button
        className={`lang-btn ${lang === 'am' ? 'lang-active' : ''}`}
        onClick={() => setLang('am')}
      >አማ</button>
    </div>
  )

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
        <div className="navbar-brand" onClick={() => navigate('/')}>
          <div className="brand-emblem">&#9770;</div>
          <div className="brand-text">
            <span className="brand-arabic">&#1607;&#1583;&#1575;&#1610;&#1577;</span>
            <span className="brand-name">Hidaya Islamic Academy</span>
          </div>
        </div>

        <div className="navbar-links">
          {navLinks.map(l => (
            <Link key={l.href} to={l.href}>{l.label}</Link>
          ))}
        </div>

        <div className="navbar-actions">
          <LangToggle />
          <button className="btn-outline" onClick={() => navigate('/parent-portal')}>{t('parentPortal')}</button>
          <button className="btn-primary" onClick={() => navigate('/role-select')}>{t('staffLogin')}</button>
        </div>

        <button
          className={`nav-hamburger${open ? ' nav-ham-open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className="nav-ham-line" />
          <span className="nav-ham-line" />
          <span className="nav-ham-line" />
        </button>
      </nav>

      {open && <div className="nav-overlay" onClick={() => setOpen(false)} />}

      <div className={`nav-drawer${open ? ' nav-drawer-open' : ''}`}>
        <div className="nav-drawer-header">
          <div className="nav-drawer-brand">
            <span className="nav-drawer-emblem">&#9770;</span>
            <div>
              <div className="nav-drawer-arabic">&#1607;&#1583;&#1575;&#1610;&#1577;</div>
              <div className="nav-drawer-name">Hidaya Islamic Academy</div>
            </div>
          </div>
          <button className="nav-drawer-close" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" width="16" height="16">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <nav className="nav-drawer-links">
          {navLinks.map(l => (
            <Link key={l.href} to={l.href} className="nav-drawer-item" onClick={() => setOpen(false)}>
              {l.label}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>
          ))}
        </nav>

        <div className="nav-drawer-sep">{t('portalAccess')}</div>

        <div className="nav-drawer-actions">
          <button className="nav-drawer-outline" onClick={() => { setOpen(false); navigate('/parent-portal') }}>
            {t('parentPortal')}
          </button>
          <button className="nav-drawer-primary" onClick={() => { setOpen(false); navigate('/role-select') }}>
            {t('staffLogin')}
          </button>
        </div>

        <LangToggle mobile />
      </div>
    </>
  )
}
