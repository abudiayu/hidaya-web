import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './style.css'

const navLinks = [
  {
    href: '/#about', label: 'About', color: '#c9a84c',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  },
  {
    href: '/#academics', label: 'Academics', color: '#4ade80',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  },
  {
    href: '/#announcements', label: 'Announcements', color: '#f87171',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  },
  {
    href: '/#contact', label: 'Contact', color: '#60a5fa',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  },
  {
    href: '/#services', label: 'Services', color: '#a78bfa',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>,
  },
]

export default function Navbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeHash, setActiveHash] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const sections = ['about','academics','announcements','contact','services']
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveHash('#' + sections[i]); return
        }
      }
      setActiveHash('')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Single clean scroll lock — locks html + body, restores on close/unmount
  useEffect(() => {
    const html = document.documentElement
    if (menuOpen) {
      html.style.overflow = 'hidden'
      document.body.style.overflow = 'hidden'
    } else {
      html.style.overflow = ''
      document.body.style.overflow = ''
    }
    return () => {
      html.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <nav className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
      <div className="navbar-brand" onClick={() => navigate('/')}>
        <div className="brand-emblem">☪</div>
        <div className="brand-text">
          <span className="brand-arabic">هداية</span>
          <span className="brand-name">Hidaya Islamic Academy</span>
        </div>
      </div>

      <div className="navbar-links">
        {navLinks.map(l => (
          <Link key={l.href} to={l.href} className={activeHash === l.href.replace('/','') ? 'nav-active' : ''}>
            {l.label}
          </Link>
        ))}
      </div>

      <div className="navbar-actions">
        <button className="btn-outline" onClick={() => navigate('/parent-portal')}>Parent Portal</button>
        <button className="btn-primary" onClick={() => navigate('/role-select')}>Staff Login</button>
      </div>

      <button className={`navbar-hamburger${menuOpen ? ' is-open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
        <span className="ham-line" /><span className="ham-line" /><span className="ham-line" />
      </button>

      {/* Backdrop — only rendered when open */}
      {menuOpen && <div className="mm-backdrop" onClick={close} />}

      {/* Drawer — always in DOM, animated via CSS */}
      <div className={`mobile-menu${menuOpen ? ' mm-open' : ''}`}>
        <div className="mobile-menu-header">
          <div className="mobile-menu-brand">
            <div className="mm-emblem-wrap"><span className="mobile-menu-emblem">☪</span></div>
            <div>
              <div className="mobile-menu-arabic">هداية</div>
              <div className="mobile-menu-academy">Hidaya Islamic Academy</div>
            </div>
          </div>
        </div>

        <nav className="mobile-menu-nav">
          {navLinks.map((l, i) => (
            <Link key={l.href} to={l.href} className="mm-nav-item" style={{ animationDelay: `${i * 0.06 + 0.1}s` }} onClick={close}>
              <span className="mm-icon-badge" style={{ '--ic': l.color }}>{l.icon}</span>
              <span className="mm-nav-label">{l.label}</span>
              <svg className="mm-nav-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><polyline points="9 18 15 12 9 6"/></svg>
            </Link>
          ))}
        </nav>

        <div className="mm-sep"><span>Portal Access</span></div>

        <div className="mobile-menu-actions">
          <button className="mm-btn-outline" onClick={() => { close(); navigate('/parent-portal') }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            <span>Parent Portal</span>
          </button>
          <button className="mm-btn-primary" onClick={() => { close(); navigate('/role-select') }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <span>Staff Login</span>
          </button>
        </div>

        <div className="mobile-menu-hadith">
          <span className="mm-hadith-mark">❝</span>
          Seeking knowledge is an obligation upon every Muslim.
          <br /><em>— Prophet Muhammad ﷺ</em>
        </div>

        <div className="mm-ornament">❋ ❋ ❋</div>
      </div>
    </nav>
  )
}
