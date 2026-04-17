import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './style.css'

const mockStudents = {
  'S001': {
    name: 'Ali Hassan', grade: 'Grade 8', rank: 2, total: 32,
    img: 'https://i.pravatar.cc/120?img=12',
    attendance: '94%', status: 'Active',
    subjects: [
      { name: 'Mathematics', score: 87, grade: 'A' },
      { name: 'Science',     score: 91, grade: 'A+' },
      { name: 'English',     score: 78, grade: 'B+' },
      { name: 'Arabic',      score: 85, grade: 'A-' },
      { name: 'History',     score: 82, grade: 'A-' },
    ],
    history: [
      { term: 'Term 1 2025', avg: '79%', rank: 4 },
      { term: 'Term 2 2025', avg: '83%', rank: 3 },
      { term: 'Term 1 2026', avg: '87%', rank: 2 },
    ],
  },
  'S002': {
    name: 'Sara Ahmed', grade: 'Grade 8', rank: 1, total: 32,
    img: 'https://i.pravatar.cc/120?img=45',
    attendance: '98%', status: 'Active',
    subjects: [
      { name: 'Mathematics', score: 95, grade: 'A+' },
      { name: 'Science',     score: 88, grade: 'A' },
      { name: 'English',     score: 92, grade: 'A+' },
      { name: 'Arabic',      score: 90, grade: 'A+' },
      { name: 'History',     score: 85, grade: 'A' },
    ],
    history: [
      { term: 'Term 1 2025', avg: '85%', rank: 2 },
      { term: 'Term 2 2025', avg: '89%', rank: 1 },
      { term: 'Term 1 2026', avg: '90%', rank: 1 },
    ],
  },
}

export default function ParentPortal() {
  const navigate = useNavigate()
  const [studentId, setStudentId] = useState('')
  const [student, setStudent] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSearch = () => {
    if (!studentId.trim()) return
    setLoading(true)
    setTimeout(() => {
      const found = mockStudents[studentId.toUpperCase()]
      setLoading(false)
      if (found) { setStudent(found); setError('') }
      else { setStudent(null); setError(`No student found with ID "${studentId}"`) }
    }, 600)
  }

  const avg = student ? Math.round(student.subjects.reduce((a,s)=>a+s.score,0)/student.subjects.length) : 0

  return (
    <div className="pp-page">
      {/* Header */}
      <header className="pp-header">
        <button className="pp-back" onClick={() => navigate('/')}>← Back to Home</button>
        <div className="pp-logo">
          <span className="pp-logo-emblem">☪</span>
          <div>
            <div className="pp-logo-arabic">هداية</div>
            <div className="pp-logo-name">Hidaya Parent Portal</div>
          </div>
        </div>
      </header>

      <div className="pp-body">
        {/* Hero Search Card */}
        <div className="pp-search-hero">
          <div className="pp-search-hero-pattern" />
          <div className="pp-search-hero-inner">
            <div className="pp-search-icon-wrap">👨‍👩‍👧</div>
            <h1>View Your Child's Progress</h1>
            <p>Enter your child's Student ID to access their academic records</p>
            <div className="pp-search-row">
              <div className="pp-search-input-wrap">
                <span className="pp-search-prefix">🔍</span>
                <input
                  type="text"
                  placeholder="Enter Student ID (e.g. S001)"
                  value={studentId}
                  onChange={e => setStudentId(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSearch()}
                />
                {studentId && (
                  <button className="pp-search-clear" onClick={() => { setStudentId(''); setStudent(null); setError('') }}>✕</button>
                )}
              </div>
              <button className="pp-search-btn" onClick={handleSearch} disabled={loading}>
                {loading ? <span className="pp-spinner">⏳</span> : 'Search'}
              </button>
            </div>
            {error && (
              <div className="pp-error">
                <span>⚠️</span> {error}
              </div>
            )}
            <div className="pp-demo-hint">Demo IDs: <strong>S001</strong>, <strong>S002</strong></div>
          </div>
        </div>

        {/* Student Results */}
        {student && (
          <div className="pp-results page-enter">

            {/* Profile Card */}
            <div className="pp-profile-card">
              <div className="pp-profile-left">
                <div className="pp-avatar-wrap">
                  <img src={student.img} alt={student.name} className="pp-avatar" />
                  <span className="pp-status-dot" />
                </div>
                <div className="pp-profile-info">
                  <h2>{student.name}</h2>
                  <div className="pp-profile-meta">
                    <span className="pp-grade-chip">{student.grade}</span>
                    <span className="pp-active-chip">✓ Active</span>
                  </div>
                </div>
              </div>
              <div className="pp-profile-stats">
                <div className="pp-pstat" style={{'--pc':'#0891b2'}}>
                  <div className="pp-pstat-val">#{student.rank}</div>
                  <div className="pp-pstat-lbl">of {student.total} students</div>
                </div>
                <div className="pp-pstat-div" />
                <div className="pp-pstat" style={{'--pc':'#16a34a'}}>
                  <div className="pp-pstat-val">{student.attendance}</div>
                  <div className="pp-pstat-lbl">Attendance</div>
                </div>
                <div className="pp-pstat-div" />
                <div className="pp-pstat" style={{'--pc':'#d97706'}}>
                  <div className="pp-pstat-val">{avg}%</div>
                  <div className="pp-pstat-lbl">Avg Score</div>
                </div>
              </div>
            </div>

            {/* Grades + History */}
            <div className="pp-grid">
              {/* Grades */}
              <div className="pp-card">
                <div className="pp-card-title">📊 Current Grades</div>
                <div className="pp-grades">
                  {student.subjects.map(s => (
                    <div key={s.name} className="pp-grade-row">
                      <span className="pp-subj">{s.name}</span>
                      <div className="pp-bar-wrap">
                        <div className="pp-bar" style={{width:`${s.score}%`}} />
                      </div>
                      <span className="pp-score">{s.score}%</span>
                      <span className={`pp-badge pp-badge-${s.grade.replace('+','p').replace('-','m')}`}>{s.grade}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* History */}
              <div className="pp-card">
                <div className="pp-card-title">📈 Performance History</div>
                <div className="pp-history">
                  {student.history.map((h, i) => (
                    <div key={h.term} className="pp-hist-row">
                      <div className="pp-hist-num">{i + 1}</div>
                      <div className="pp-hist-info">
                        <div className="pp-hist-term">{h.term}</div>
                        <div className="pp-hist-bar-wrap">
                          <div className="pp-hist-bar" style={{width:h.avg}} />
                        </div>
                      </div>
                      <div className="pp-hist-right">
                        <div className="pp-hist-avg">{h.avg}</div>
                        <div className="pp-hist-rank">Rank #{h.rank}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mini donut */}
                <div className="pp-donut-wrap">
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#e2e8f0" strokeWidth="10"/>
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#0891b2" strokeWidth="10"
                      strokeDasharray={`${(avg/100)*238.8} 238.8`} strokeLinecap="round"
                      transform="rotate(-90 50 50)"/>
                    <text x="50" y="55" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0891b2">{avg}%</text>
                  </svg>
                  <div className="pp-donut-label">Overall Average</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <footer className="pp-footer">
        <span>☪ Hidaya Islamic Academy — Parent Portal</span>
        <span>© 2026 All rights reserved</span>
      </footer>
    </div>
  )
}
