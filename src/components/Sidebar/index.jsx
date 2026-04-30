import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLang } from '../../context/LangContext'
import './style.css'

const roleColors = {
  teacher:   '#1a73e8',
  assistant: '#7c3aed',
  manager:   '#0891b2',
  owner:     '#d97706',
}

const roleLabels = {
  en: { teacher: 'Teacher', assistant: 'Assistant', manager: 'Manager', owner: 'Owner' },
  am: { teacher: 'አስተማሪ', assistant: 'ረዳት',      manager: 'አስተዳዳሪ', owner: 'ባለቤት'  },
}

export default function Sidebar({ role, items, active, onSelect }) {
  const navigate = useNavigate()
  const { lang, t, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const color = roleColors[role] || '#1a73e8'

  const handleSelect = (id) => {
    onSelect(id)
    setOpen(false)
  }

  const roleName = roleLabels[lang]?.[role] || roleLabels['en'][role]

  return (
    <>
      {/* Hamburger (mobile) — only show when sidebar is closed */}
      {!open && (
        <button
          className="sb-toggle"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          style={{ borderColor: color, color }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            strokeLinecap="round" width="18" height="18">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      )}

      {/* Overlay */}
      <div
        className={`sb-overlay ${open ? 'sb-overlay-visible' : ''}`}
        onClick={() => setOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`sb-sidebar ${open ? 'sb-sidebar-open' : ''}`}
        style={{ '--sc': color }}
      >
        {/* Header */}
        <div className="sb-header">
          <div className="sb-header-left">
            <div className="sb-dot" style={{ background: color }} />
            <div>
              <div className="sb-role" style={{ color }}>{roleName}</div>
              <div className="sb-sub">{t('dashboard')}</div>
            </div>
          </div>
          <button className="sb-close" onClick={() => setOpen(false)} aria-label="Close">✕</button>
        </div>

        {/* Nav */}
        <nav className="sb-nav">
          {items.map((item) => (
            <button
              key={item.id}
              className={`sb-item ${active === item.id ? 'sb-active' : ''}`}
              style={active === item.id ? { background: color + '18', color, borderLeftColor: color } : {}}
              onClick={() => handleSelect(item.id)}
            >
              <span className="sb-icon">{item.icon}</span>
              <span className="sb-label">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Language toggle */}
        <div className="sb-lang-toggle">
          <button
            className={`sb-lang-btn ${lang === 'en' ? 'sb-lang-active' : ''}`}
            style={lang === 'en' ? { background: color, color: '#fff', borderColor: color } : {}}
            onClick={() => setLang('en')}
          >
            {t('english')}
          </button>
          <button
            className={`sb-lang-btn ${lang === 'am' ? 'sb-lang-active' : ''}`}
            style={lang === 'am' ? { background: color, color: '#fff', borderColor: color } : {}}
            onClick={() => setLang('am')}
          >
            {t('amharic')}
          </button>
        </div>

        {/* Back */}
        <button className="sb-back" onClick={() => navigate('/')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          {t('backToHome')}
        </button>
      </aside>
    </>
  )
}
