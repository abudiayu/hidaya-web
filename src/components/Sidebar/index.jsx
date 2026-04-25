import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './style.css'

const roleColors = {
  teacher: '#1a73e8',
  assistant: '#7c3aed',
  manager: '#0891b2',
  owner: '#d97706',
}

export default function Sidebar({
  role,
  items,
  active,
  onSelect,
  mobileOpen,
  onMobileToggle,
}) {
  const navigate = useNavigate()
  const color = roleColors[role]

  // ✅ SINGLE CLEAN SCROLL LOCK (FIXED)
  useEffect(() => {
    const html = document.documentElement
    const body = document.body

    if (mobileOpen) {
      html.classList.add('no-scroll')
      body.classList.add('no-scroll')
    } else {
      html.classList.remove('no-scroll')
      body.classList.remove('no-scroll')
    }

    return () => {
      html.classList.remove('no-scroll')
      body.classList.remove('no-scroll')
    }
  }, [mobileOpen])

  const handleSelect = (id) => {
    onSelect(id)
    onMobileToggle(false)
  }

  return (
    <>
      {/* Desktop */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ borderColor: color }}>
          <span>{role}</span>
        </div>

        <nav className="sidebar-nav">
          {items.map((item) => (
            <button
              key={item.id}
              className={`sidebar-item ${active === item.id ? 'active' : ''}`}
              onClick={() => handleSelect(item.id)}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <button className="sidebar-logout" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </aside>

      {/* Mobile Top Bar */}
      <div className="mobile-dash-bar" style={{ borderColor: color }}>
        <div className="mobile-dash-brand">{role} Dashboard</div>

        <button
          className="mobile-dash-menu-btn"
          onClick={() => onMobileToggle(!mobileOpen)}
        >
          Menu
        </button>
      </div>

      {/* Overlay */}
      <div
        className={`mobile-drawer-overlay ${mobileOpen ? 'mob-open' : ''}`}
        onClick={() => onMobileToggle(false)}
      >
        <div
          className={`mobile-drawer ${mobileOpen ? 'mob-open' : ''}`}
          onClick={(e) => e.stopPropagation()}
          style={{ borderColor: color }}
        >
          <div className="mobile-drawer-header">
            <span>{role}</span>

            <button onClick={() => onMobileToggle(false)}>✕</button>
          </div>

          <nav className="mobile-drawer-nav">
            {items.map((item) => (
              <button
                key={item.id}
                className="mobile-drawer-item"
                onClick={() => handleSelect(item.id)}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          <button onClick={() => navigate('/')}>Back to Home</button>
        </div>
      </div>
    </>
  )
}