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
          <Link to="/#about"          onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/#academics"      onClick={() => setMenuOpen(false)}>Academics</Link>
          <Link to="/#announcements"  onClick={() => setMenuOpen(false)}>Announcements</Link>
          <Link to="/#contact"        onClick={() => setMenuOpen(false)}>Contact</Link>
          <div className="mobile-menu-divider" />
          <button className="mobile-menu-btn outline" onClick={() => { setMenuOpen(false); navigate('/parent-portal') }}>
            👨‍👩‍👧 Parent Portal
          </button>
          <button className="mobile-menu-btn primary" onClick={() => { setMenuOpen(false); navigate('/role-select') }}>
            👨‍🏫 Staff Login
          </button>
        </div>
      )}
    </nav>
  )
}
