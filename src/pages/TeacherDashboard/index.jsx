import { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import DashboardCard from '../../components/DashboardCard'
import { useFileStore } from '../../context/FileStore'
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
  const [attendance, setAttendance] = useState({})
  const [attendanceLocked, setAttendanceLocked] = useState(false)
  const [topic, setTopic] = useState({ title: '', desc: '' })
  const [topicLocked, setTopicLocked] = useState(false)
  const [grades, setGrades] = useState({})
  const [gradesLocked, setGradesLocked] = useState(false)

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
                <button className="submit-btn" onClick={() => setTopicLocked(true)}>
                  Submit Topic
                </button>
              )}
            </div>
          </div>
        )

      case 'results':
        return (
          <div className="dash-content page-enter">
            <h2 className="section-heading">📊 Student Results</h2>
            {gradesLocked && <div className="locked-banner">🔒 Results submitted — no further edits allowed</div>}
            <div className="grades-table">
              <div className="grades-header">
                <span>Student</span><span>Math</span><span>Science</span><span>English</span>
              </div>
              {students.map((s) => (
                <div key={s} className="grades-row">
                  <span className="student-name">{s}</span>
                  {['math', 'science', 'english'].map((sub) => (
                    <input
                      key={sub}
                      type="number"
                      min="0" max="100"
                      placeholder="—"
                      disabled={gradesLocked}
                      value={grades[`${s}-${sub}`] || ''}
                      onChange={(e) => setGrades({ ...grades, [`${s}-${sub}`]: e.target.value })}
                      className="grade-input"
                    />
                  ))}
                </div>
              ))}
            </div>
            {!gradesLocked && (
              <button className="submit-btn" onClick={() => setGradesLocked(true)}>
                Submit Results
              </button>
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
