import { useNavigate } from 'react-router-dom'
import './style.css'

const staffRoles = [
  { id: 'teacher',   icon: '👨‍🏫', label: 'Teacher',   desc: 'Attendance, topics & results',   color: '#c9a84c', bg: 'rgba(201,168,76,0.1)' },
  { id: 'assistant', icon: '👨‍💼', label: 'Assistant',  desc: 'Calendar & task monitoring',     color: '#4caf8c', bg: 'rgba(76,175,140,0.1)' },
  { id: 'manager',   icon: '🏢',   label: 'Manager',   desc: 'Manage students & staff',        color: '#5b8dd9', bg: 'rgba(91,141,217,0.1)' },
  { id: 'owner',     icon: '👑',   label: 'Owner',     desc: 'Full system analytics',          color: '#9b6dff', bg: 'rgba(155,109,255,0.1)' },
]

export default function RoleSelectPage() {
  const navigate = useNavigate()

  return (
    <div className="rs-page">
      {/* Background */}
      <div className="rs-bg" />
      <div className="rs-ornament rs-orn-tl">❋</div>
      <div className="rs-ornament rs-orn-br">❋</div>

      <div className="rs-scroll-wrap">
        <button className="rs-back" onClick={() => navigate('/')}>← Back</button>

        <div className="rs-card">
          {/* Header */}
          <div className="rs-header">
            <div className="rs-emblem">☪</div>
            <div className="rs-arabic">هداية</div>
            <h1 className="rs-title">Hidaya Islamic Academy</h1>
            <p className="rs-sub">Select your role to continue</p>
          </div>

          {/* Staff section */}
          <div className="rs-section">
            <div className="rs-section-label">
              <span className="rs-label-dot" />
              Staff Login
            </div>
            <div className="rs-staff-grid">
              {staffRoles.map((role) => (
                <button
                  key={role.id}
                  className="rs-role-tile"
                  style={{ '--tc': role.color, '--tbg': role.bg }}
                  onClick={() => navigate(`/login/${role.id}`)}
                >
                  <div className="rs-tile-icon-wrap">
                    <span className="rs-tile-icon">{role.icon}</span>
                  </div>
                  <div className="rs-tile-label">{role.label}</div>
                  <div className="rs-tile-desc">{role.desc}</div>
                  <div className="rs-tile-arrow">→</div>
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="rs-divider">
            <span /><span className="rs-div-text">or</span><span />
          </div>

          {/* Parent section */}
          <div className="rs-section">
            <div className="rs-section-label">
              <span className="rs-label-dot rs-dot-parent" />
              Parent Login
            </div>
            <button
              className="rs-parent-btn"
              onClick={() => navigate('/parent-portal')}
            >
              <div className="rs-parent-left">
                <div className="rs-parent-icon-wrap">
                  <span>👨‍👩‍👧</span>
                </div>
                <div>
                  <div className="rs-parent-label">Parent / Guardian</div>
                  <div className="rs-parent-desc">View your child's grades & performance</div>
                </div>
              </div>
              <span className="rs-parent-arrow">→</span>
            </button>
          </div>

          {/* Footer note */}
          <div className="rs-footer-note">
            <span>🔒</span>
            <span>Secure role-based access</span>
          </div>
        </div>
      </div>
    </div>
  )
}
