import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './style.css'

const roleConfig = {
  teacher:   { icon: '👨‍🏫', label: 'Teacher',   color: '#c9a84c', redirect: '/dashboard/teacher',   desc: 'Access attendance, topics & results' },
  assistant: { icon: '👨‍💼', label: 'Assistant',  color: '#4caf8c', redirect: '/dashboard/assistant', desc: 'Manage calendar & monitor tasks' },
  manager:   { icon: '🏢',   label: 'Manager',   color: '#5b8dd9', redirect: '/dashboard/manager',   desc: 'Manage students, staff & data' },
  owner:     { icon: '👑',   label: 'Owner',     color: '#9b6dff', redirect: '/dashboard/owner',     desc: 'Full system analytics & control' },
}

export default function LoginPage() {
  const { role } = useParams()
  const navigate = useNavigate()
  const config = roleConfig[role] || roleConfig.teacher
  const [form, setForm] = useState({ id: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate(config.redirect)
    }, 900)
  }

  return (
    <div className="login-page page-enter">
      <div className="login-bg-pattern" />
      <div className="login-ornament login-ornament-tl">❋</div>
      <div className="login-ornament login-ornament-br">❋</div>

      <button className="login-back-btn" onClick={() => navigate('/role-select')}>
        ← Back
      </button>

      <div className="login-container">
        {/* Left panel */}
        <div className="login-left" style={{ '--role-color': config.color }}>
          <div className="login-left-pattern" />
          <div className="login-left-content">
            <div className="login-emblem">☪</div>
            <div className="login-arabic">هداية</div>
            <div className="login-academy-name">Hidaya Islamic Academy</div>
            <div className="login-role-badge">
              <span className="login-role-icon">{config.icon}</span>
              <span>{config.label} Portal</span>
            </div>
            <p className="login-role-desc">{config.desc}</p>
            <div className="login-hadith">
              "Knowledge is the life of the mind"
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="login-right">
          <div className="login-form-header">
            <div className="login-form-icon" style={{ background: `linear-gradient(135deg, ${config.color}22, ${config.color}44)`, border: `2px solid ${config.color}44` }}>
              {config.icon}
            </div>
            <h2 style={{ color: config.color }}>{config.label} Login</h2>
            <p>Enter your credentials to access your dashboard</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-form-group">
              <label>Staff ID / Username</label>
              <div className="login-input-wrap">
                <span className="login-input-icon">👤</span>
                <input
                  type="text"
                  placeholder={`Enter your ${config.label.toLowerCase()} ID`}
                  value={form.id}
                  onChange={(e) => setForm({ ...form, id: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="login-form-group">
              <label>Password</label>
              <div className="login-input-wrap">
                <span className="login-input-icon">🔒</span>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  className="login-toggle-pass"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="login-submit-btn"
              style={{ background: `linear-gradient(135deg, ${config.color}, ${config.color}cc)` }}
              disabled={loading}
            >
              {loading
                ? <span className="login-spinner">⏳ Signing in...</span>
                : `Sign in as ${config.label} →`
              }
            </button>
          </form>

          <div className="login-demo-note">
            <span>🧪</span>
            <span>Demo mode — any credentials will work</span>
          </div>
        </div>
      </div>
    </div>
  )
}
