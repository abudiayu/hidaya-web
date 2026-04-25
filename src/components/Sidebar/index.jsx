import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './style.css'

const roleColors = {
  teacher:   '#1a73e8',
  assistant: '#7c3aed',
  manager:   '#0891b2',
  owner:     '#d97706',
}

const roleLabels = {
  teacher: 'Teacher',
  assistant: 'Assistant',
  manager: 'Manager',
  owner: 'Owner',
}

export default function Sidebar({ role, items, active, onSelect }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const color = roleColors[role] || '#1a73e8'

  const handleSelect = (id) => {
    onSelect(id)
    setOpen(false)
  }

  return (
    <>
      {/* ── Hamburger button (mobile only) ── */}
      <button
        className="sb-toggle"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        style={{ borderColor: color, color }}
      >
        ☰
      </button>

      {/* ── Dark overlay (mobile only) ── */}
      <div
        className={`sb-overlay ${open ? 'sb-overlay-visible' : ''}`}
        onClick={() => setOpen(false)}
      />

      {/* ── Sidebar ── */}
      <aside
        className={`sb-sidebar ${open ? 'sb-sidebar-open' : ''}`}
        style={{ '--sc': color }}
      >
        {/* Header */}
        <div className="sb-header">
          <div className="sb-header-left">
            <div className="sb-dot" style={{ background: color }} />
            <div>
              <div className="sb-role" style={{ color }}>{roleLabels[role]}</div>
              <div className="sb-sub">Dashboard</div>
            </div>
          </div>
          <button
            className="sb-close"
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Nav */}
        <nav className="sb-nav">
          {items.map((item) => (
            <button
              key={item.id}
              className={`sb-item ${active === item.id ? 'sb-active' : ''}`}
              style={active === item.id
                ? { background: color + '18', color, borderLeftColor: color }
                : {}}
              onClick={() => handleSelect(item.id)}
            >
              <span className="sb-icon">{item.icon}</span>
              <span className="sb-label">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <button className="sb-back" onClick={() => navigate('/')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Back to Home
        </button>
      </aside>
    </>
  )
}
