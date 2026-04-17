import { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import DashboardCard from '../../components/DashboardCard'
import { useFileStore } from '../../context/FileStore'
import { useTeacherStore } from '../../context/TeacherStore'
import './style.css'

const sidebarItems = [
  { id: 'overview',    icon: '🏠', label: 'Overview' },
  { id: 'attendance',  icon: '📋', label: 'Attendance' },
  { id: 'topics',      icon: '📚', label: 'Daily Topics' },
  { id: 'results',     icon: '📊', label: 'Results' },
  { id: 'view',        icon: '👁️',  label: 'View Submitted' },
  { id: 'files',       icon: '📎', label: 'Received Files' },
]

const students = ['Ali Hassan', 'Sara Ahmed', 'Omar Khalid', 'Fatima Noor', 'Yusuf Ibrahim']

export default function TeacherDashboard() {
  const [active, setActive] = useState('overview')
  const { files, updateStatus } = useFileStore()
  const myFiles = files.filter(f => f.target?.id?.startsWith('T'))
  const { addTopic, submitResults } = useTeacherStore()
  const [attendance, setAttendance] = useState({})
  const [attendanceLocked, setAttendanceLocked] = useState(false)
  const [topic, setTopic] = useState({ title: '', desc: '' })
  const [topicLocked, setTopicLocked] = useState(false)
  // CA state: { 'Ali Hassan': { parts: [10,10,10,10,10], locked: false } }
  const [caData, setCaData] = useState(() =>
    students.reduce((acc, s) => ({
      ...acc,
      [s]: { parts: [null, null, null, null, null], locked: false }
    }), {})
  )
  const [caPartCount, setCaPartCount] = useState(5)   // 5×10% or 10×5%
  const [caSubmitted, setCaSubmitted] = useState(false)
  const TEACHER_SUBJECT = 'Mathematics'

  const caTotal = (parts) => {
    const filled = parts.filter(v => v !== null && v !== '')
    if (!filled.length) return 0
    const sum = filled.reduce((a, b) => a + Number(b), 0)
    // scale to 50
    return Math.min(50, Math.round((sum / (caPartCount * (100 / caPartCount))) * 50))
  }

  const updateCaPart = (student, idx, val) => {
    const max = 100 / caPartCount
    const clamped = Math.min(max, Math.max(0, Number(val)))
    setCaData(prev => ({
      ...prev,
      [student]: { ...prev[student], parts: prev[student].parts.map((p, i) => i === idx ? clamped : p) }
    }))
  }

  const handleSubmitCA = () => {
    const results = {
      subject: TEACHER_SUBJECT,
      teacherName: 'Mr. Ali',
      submittedAt: new Date().toLocaleString(),
      students: students.map(s => ({
        name: s,
        parts: caData[s].parts,
        ca: caTotal(caData[s].parts),
        exam: null,
      }))
    }
    submitResults(results)
    setCaSubmitted(true)
  }

  const renderContent = () => {
    switch (active) {
      case 'overview':
        return (
          <div className="dash-content page-enter">
            <div className="dash-welcome">
              <h2>Welcome back, Teacher 👨‍🏫</h2>
              <p>Here's your daily overview</p>
            </div>
            <div className="cards-grid">
              <DashboardCard icon="📋" title="Attendance System" description="Mark daily attendance. Locked after submission." badge="Daily" color="#1a73e8" />
              <DashboardCard icon="📚" title="Daily Topic Submission" description="Submit today's lesson topic and description." badge="Daily" color="#7c3aed" />
              <DashboardCard icon="📊" title="Student Results" description="Enter and submit student grades." badge="Per Term" color="#0891b2" />
              <DashboardCard icon="👁️" title="View Submitted Data" description="Attendance, topics and results — read-only." locked color="#00c896" />
            </div>
            <div className="readonly-notice">
              🔒 Submitted data is READ-ONLY (cannot be edited)
            </div>
          </div>
        )

      case 'attendance':
        return (
          <div className="dash-content page-enter">
            <h2 className="section-heading">📋 Mark Attendance</h2>
            <p className="section-sub">Today: {new Date().toDateString()}</p>
            {attendanceLocked && <div className="locked-banner">🔒 Attendance submitted — locked for today</div>}
            <div className="attendance-list">
              {students.map((s) => (
                <div key={s} className="attendance-row">
                  <span className="student-name">{s}</span>
                  <div className="att-buttons">
                    {['Present', 'Absent', 'Late'].map((status) => (
                      <button
                        key={status}
                        disabled={attendanceLocked}
                        className={`att-btn att-${status.toLowerCase()} ${attendance[s] === status ? 'selected' : ''}`}
                        onClick={() => setAttendance({ ...attendance, [s]: status })}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {!attendanceLocked && (
              <button className="submit-btn" onClick={() => setAttendanceLocked(true)}>
                Submit Attendance
              </button>
            )}
          </div>
        )

      case 'topics':
        return (
          <div className="dash-content page-enter">
            <h2 className="section-heading">📚 Daily Topic Submission</h2>
            {topicLocked && <div className="locked-banner">🔒 Topic submitted — locked for today</div>}
            <div className="form-card">
              <div className="form-group">
                <label>Lesson Topic</label>
                <input
                  type="text"
                  placeholder="e.g. Introduction to Algebra"
                  value={topic.title}
                  disabled={topicLocked}
                  onChange={(e) => setTopic({ ...topic, title: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  placeholder="Describe what was covered in today's lesson..."
                  value={topic.desc}
                  disabled={topicLocked}
                  rows={4}
                  onChange={(e) => setTopic({ ...topic, desc: e.target.value })}
                />
              </div>
              {!topicLocked && (
                <button className="submit-btn" onClick={() => {
                  if (topic.title) {
                    addTopic({
                      teacherId: 'T001',
                      teacherName: 'Mr. Ali',
                      subject: 'Math',
                      date: new Date().toISOString().split('T')[0],
                      title: topic.title,
                      desc: topic.desc,
                      submittedAt: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}),
                    })
                  }
                  setTopicLocked(true)
                }}>
                  Submit Topic
                </button>
              )}
            </div>
          </div>
        )

      case 'results':
        return (
          <div className="dash-content page-enter">
            <div className="gr-header">
              <div>
                <h2 className="section-heading">📊 Student Results — CA Entry</h2>
                <p className="section-sub">Subject: <strong>{TEACHER_SUBJECT}</strong> · You are entering the <strong>Continuous Assessment (50%)</strong> portion only.</p>
              </div>
              {!caSubmitted && (
                <div className="gr-part-selector">
                  <span>CA Parts:</span>
                  {[5, 10].map(n => (
                    <button
                      key={n}
                      className={`gr-part-btn ${caPartCount === n ? 'active' : ''}`}
                      onClick={() => setCaPartCount(n)}
                    >
                      {n}×{100/n}%
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="gr-legend">
              <div className="gr-legend-item ca">📝 CA (50%) — Your entry</div>
              <div className="gr-legend-item exam">📋 Final Exam (50%) — Locked / Added separately</div>
              <div className="gr-legend-item total">🏆 Total (100%) — Auto-calculated</div>
            </div>

            {caSubmitted && (
              <div className="locked-banner">🔒 CA marks submitted — no further edits allowed</div>
            )}

            <div className="gr-table-wrap">
              {/* Header */}
              <div className="gr-table-head">
                <div className="gr-col-student">Student</div>
                <div className="gr-col-parts">
                  CA Parts ({caPartCount}×{100/caPartCount}% each = 50% total)
                </div>
                <div className="gr-col-ca">CA /50</div>
                <div className="gr-col-exam">Exam /50</div>
                <div className="gr-col-total">Total /100</div>
              </div>

              {students.map(s => {
                const d = caData[s]
                const ca = caTotal(d.parts)
                const exam = 0  // locked — not entered by teacher
                const total = ca + exam
                const grade = total >= 90 ? 'A+' : total >= 80 ? 'A' : total >= 70 ? 'B+' : total >= 60 ? 'B' : total >= 50 ? 'C' : 'F'
                const gradeColor = total >= 80 ? '#16a34a' : total >= 60 ? '#0891b2' : total >= 50 ? '#d97706' : '#dc2626'

                return (
                  <div key={s} className="gr-table-row">
                    <div className="gr-col-student">
                      <div className="gr-student-name">{s}</div>
                    </div>

                    <div className="gr-col-parts">
                      <div className="gr-parts-grid" style={{ gridTemplateColumns: `repeat(${caPartCount}, 1fr)` }}>
                        {Array.from({ length: caPartCount }).map((_, i) => (
                          <div key={i} className="gr-part-cell">
                            <div className="gr-part-label">{100/caPartCount}%</div>
                            <input
                              type="number"
                              min="0"
                              max={100/caPartCount}
                              placeholder="—"
                              disabled={caSubmitted}
                              value={d.parts[i] ?? ''}
                              onChange={e => updateCaPart(s, i, e.target.value)}
                              className="gr-part-input"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="gr-col-ca">
                      <div className="gr-ca-score" style={{ color: ca > 0 ? '#0891b2' : '#94a3b8' }}>
                        {ca > 0 ? ca : '—'}
                      </div>
                      <div className="gr-ca-bar-wrap">
                        <div className="gr-ca-bar" style={{ width: `${(ca/50)*100}%` }} />
                      </div>
                    </div>

                    <div className="gr-col-exam">
                      <div className="gr-exam-locked">
                        <span>🔒</span>
                        <span>—</span>
                      </div>
                      <div className="gr-exam-note">Pending</div>
                    </div>

                    <div className="gr-col-total">
                      <div className="gr-total-score" style={{ color: gradeColor }}>
                        {ca > 0 ? total : '—'}
                      </div>
                      {ca > 0 && (
                        <span className="gr-grade-badge" style={{ background: `${gradeColor}18`, color: gradeColor }}>
                          {grade}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {!caSubmitted && (
              <div className="gr-submit-row">
                <div className="gr-submit-note">
                  ⚠️ Once submitted, CA marks cannot be edited. Final exam marks will be added separately.
                </div>
                <button className="submit-btn" onClick={handleSubmitCA}>
                  Submit CA Marks
                </button>
              </div>
            )}

            {caSubmitted && (
              <div className="gr-summary">
                <div className="gr-summary-title">📊 CA Summary — {TEACHER_SUBJECT}</div>
                <div className="gr-summary-grid">
                  {students.map(s => {
                    const ca = caTotal(caData[s].parts)
                    const grade = ca >= 45 ? 'A+' : ca >= 40 ? 'A' : ca >= 35 ? 'B+' : ca >= 30 ? 'B' : ca >= 25 ? 'C' : 'F'
                    return (
                      <div key={s} className="gr-summary-card">
                        <div className="gr-summary-name">{s}</div>
                        <div className="gr-summary-ca">{ca}<span>/50</span></div>
                        <div className="gr-summary-grade">{grade}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        )

      case 'view':
        return (
          <div className="dash-content page-enter">
            <h2 className="section-heading">👁️ View Submitted Data</h2>
            <div className="readonly-notice">🔒 Submitted data is READ-ONLY (cannot be edited)</div>
            <div className="view-sections">
              <div className="view-block">
                <h3>Attendance Records</h3>
                {Object.keys(attendance).length === 0
                  ? <p className="empty-msg">No attendance submitted yet.</p>
                  : students.map((s) => (
                    <div key={s} className="view-row">
                      <span>{s}</span>
                      <span className={`att-badge att-${(attendance[s] || 'not marked').toLowerCase()}`}>
                        {attendance[s] || 'Not Marked'}
                      </span>
                    </div>
                  ))
                }
              </div>
              <div className="view-block">
                <h3>Today's Topic</h3>
                {!topicLocked
                  ? <p className="empty-msg">No topic submitted yet.</p>
                  : <div className="view-topic"><strong>{topic.title}</strong><p>{topic.desc}</p></div>
                }
              </div>
            </div>
          </div>
        )

      case 'files':
        return (
          <div className="dash-content page-enter">
            <div className="rf-header">
              <h2 className="section-heading">📎 Received Files</h2>
              <span className="rf-count-badge">{myFiles.length} file{myFiles.length !== 1 ? 's' : ''}</span>
            </div>
            {myFiles.length === 0 ? (
              <div className="rf-empty">
                <div className="rf-empty-icon">📭</div>
                <div className="rf-empty-title">No files received yet</div>
                <div className="rf-empty-sub">Files sent by the Manager will appear here</div>
              </div>
            ) : (
              <div className="rf-list">
                {myFiles.map(f => (
                  <div key={f.id} className={`rf-card rf-${f.status}`}>
                    <div className="rf-card-left">
                      <div className="rf-file-icon">📄</div>
                      <div className="rf-file-info">
                        <div className="rf-file-name">{f.file?.name || 'Unnamed file'}</div>
                        <div className="rf-file-meta">
                          From: <strong>Manager</strong> ·
                          {f.permission === 'view' ? ' 👁️ View Only' : ' ⬇️ Download Allowed'} ·
                          <span className={`rf-status rf-status-${f.status}`}>
                            {f.status === 'pending' ? ' ⏳ Pending' : f.status === 'accepted' ? ' ✅ Accepted' : ' ❌ Rejected'}
                          </span>
                        </div>
                        {f.message && <div className="rf-message">"{f.message}"</div>}
                      </div>
                    </div>
                    <div className="rf-card-right">
                      {f.status === 'pending' && (
                        <div className="rf-actions">
                          <button className="rf-accept" onClick={() => updateStatus(f.id, 'accepted')}>✓ Accept</button>
                          <button className="rf-reject" onClick={() => updateStatus(f.id, 'rejected')}>✕ Reject</button>
                        </div>
                      )}
                      {f.status === 'accepted' && f.permission === 'download' && (
                        <button className="rf-download">⬇️ Download</button>
                      )}
                      {f.status === 'accepted' && f.permission === 'view' && (
                        <span className="rf-view-only">👁️ View Only</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )

      default: return null
    }
  }

  return (
    <div className="dashboard-layout">
      <Sidebar role="teacher" items={sidebarItems} active={active} onSelect={setActive} />
      <main className="dashboard-main">{renderContent()}</main>
    </div>
  )
}
