import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './style.css'

const roleColors = {
  teacher:   '#1a73e8',
  assistant: '#7c3aed',
  manager:   '#0891b2',
  owner:     '#d97706',
}

const roleIcons = {
  teacher: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <circle cx="12" cy="7" r="4"/><path d="M5.5 21a8.38 8.38 0 0 1 13 0"/>
      <path d="M17 11l3-1.5v5"/><line x1="17" y1="14.5" x2="20" y2="14.5"/>
    </svg>
  ),
  assistant: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
      <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
      <line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/>
    </svg>
  ),
  manager: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  owner: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <circle cx="12" cy="8" r="6"/>
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
    </svg>
  ),
}

export default function Sidebar({ role, items, active, onSelect }) {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const color = roleColors[role]

  const handleSelect = (id) => {
    onSelect(id)
    setMobileOpen(false)
  }

  return (
    <>
      {/* ── Desktop sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ borderColor: color }}>
          <span className="sidebar-role-icon" style={{ color }}>{roleIcons[role]}</span>
          <div>
            <div className="sidebar-role-label">Logged in as</div>
            <div className="sidebar-role-name" style={{ color }}>
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </div>
          </div>
        </div>
        <nav className="sidebar-nav">
          {items.map((item) => (
            <button
              key={item.id}
              className={`sidebar-item ${active === item.id ? 'active' : ''}`}
              style={active === item.id ? { borderColor: color, color } : {}}
              onClick={() => handleSelect(item.id)}
            >
              <span className="sidebar-item-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <button className="sidebar-logout" onClick={() => navigate('/')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Back to Home
        </button>
      </aside>

      {/* ── Mobile top bar (mobile only) ── */}
      <div className="mobile-dash-bar" style={{ borderColor: color }}>
        <div className="mobile-dash-brand">
          <span style={{ color }}>{roleIcons[role]}</span>
          <span style={{ color }}>{role.charAt(0).toUpperCase() + role.slice(1)} Dashboard</span>
        </div>
        <button
          className="mobile-dash-menu-btn"
          style={{ borderColor: color, color }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Open menu"
        >
          {mobileOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="16" height="16">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="16" height="16">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          )}
          Menu
        </button>
      </div>

      {/* ── Mobile drawer (mobile only) ── */}
      {mobileOpen && (
        <div className="mobile-drawer-overlay" onClick={() => setMobileOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()} style={{ borderTopColor: color }}>
            <div className="mobile-drawer-header" style={{ borderColor: color }}>
              <span style={{ color }}>{roleIcons[role]}</span>
              <span style={{ color, fontWeight: 700 }}>{role.charAt(0).toUpperCase() + role.slice(1)}</span>
            </div>
            {items.map((item) => (
              <button
                key={item.id}
                className={`mobile-drawer-item ${active === item.id ? 'active' : ''}`}
                style={active === item.id ? { background: `${color}18`, color } : {}}
                onClick={() => handleSelect(item.id)}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
            <button className="mobile-drawer-back" onClick={() => navigate('/')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
              Back to Home
            </button>
          </div>
        </div>
      )}
    </>
  )
}
