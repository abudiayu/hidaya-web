import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './style.css'

export default function Sidebar({ role, items, active, onSelect }) {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const roleColors = {
    teacher:   '#1a73e8',
    assistant: '#7c3aed',
    manager:   '#0891b2',
    owner:     '#d97706',
  }

  const roleIcons = {
    teacher:   '👨‍🏫',
    assistant: '👨‍💼',
    manager:   '🏢',
    owner:     '👑',
  }

  const color = roleColors[role]

  const handleSelect = (id) => {
    onSelect(id)
    setMobileOpen(false)
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ borderColor: color }}>
          <span className="sidebar-role-icon">{roleIcons[role]}</span>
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
          ← Back to Home
        </button>
      </aside>

      {/* Mobile top bar */}
      <div className="mobile-dash-bar" style={{ borderColor: color }}>
        <div className="mobile-dash-brand">
          <span>{roleIcons[role]}</span>
          <span style={{ color }}>{role.charAt(0).toUpperCase() + role.slice(1)} Dashboard</span>
        </div>
        <button
          className="mobile-dash-menu-btn"
          style={{ borderColor: color, color }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? '✕' : '☰'} Menu
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="mobile-drawer-overlay" onClick={() => setMobileOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()} style={{ borderTopColor: color }}>
            <div className="mobile-drawer-header" style={{ borderColor: color }}>
              <span>{roleIcons[role]}</span>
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
              ← Back to Home
            </button>
          </div>
        </div>
      )}
    </>
  )
}
