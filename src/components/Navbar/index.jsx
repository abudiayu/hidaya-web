import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './style.css'

export default function Navbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate('/')}>
        <div className="brand-emblem">☪</div>
        <div className="brand-text">
          <span className="brand-arabic">هداية</span>
          <span className="brand-name">Hidaya Islamic Academy</span>
        </div>
      </div>

      <div className="navbar-links">
        <Link to="/#about">About</Link>
        <Link to="/#academics">Academics</Link>
        <Link to="/#announcements">Announcements</Link>
        <Link to="/#contact">Contact</Link>
      </div>

      <div className="navbar-actions">
        <button className="btn-outline" onClick={() => navigate('/parent-portal')}>Parent Portal</button>
        <button className="btn-primary" onClick={() => navigate('/role-select')}>Staff Login</button>
      </div>

      <button className="navbar-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
        <span className={`ham-line ${menuOpen ? 'open' : ''}`} />
        <span className={`ham-line ${menuOpen ? 'open' : ''}`} />
        <span className={`ham-line ${menuOpen ? 'open' : ''}`} />
      </button>

      {menuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-header">
            <div className="mobile-menu-brand">
              <span className="mobile-menu-emblem">☪</span>
              <div>
                <div className="mobile-menu-arabic">هداية</div>
                <div className="mobile-menu-academy">Hidaya Islamic Academy</div>
              </div>
            </div>
          </div>
          <nav className="mobile-menu-nav">
            <Link to="/#about"         onClick={() => setMenuOpen(false)}>
              <span className="mm-icon">🕌</span> About
            </Link>
            <Link to="/#academics"     onClick={() => setMenuOpen(false)}>
              <span className="mm-icon">📚</span> Academics
            </Link>
            <Link to="/#announcements" onClick={() => setMenuOpen(false)}>
              <span className="mm-icon">📢</span> Announcements
            </Link>
            <Link to="/#contact"       onClick={() => setMenuOpen(false)}>
              <span className="mm-icon">📞</span> Contact
            </Link>
          </nav>
          <div className="mobile-menu-divider" />
          <div className="mobile-menu-actions">
            <button className="mm-btn-outline" onClick={() => { setMenuOpen(false); navigate('/parent-portal') }}>
              <span>👨‍👩‍👧</span> Parent Portal
            </button>
            <button className="mm-btn-primary" onClick={() => { setMenuOpen(false); navigate('/role-select') }}>
              <span>👨‍🏫</span> Staff Login
            </button>
          </div>
          <div className="mobile-menu-hadith">
            "Seeking knowledge is an obligation upon every Muslim." — Prophet Muhammad ﷺ
          </div>
        </div>
      )}
    </nav>
  )
}
