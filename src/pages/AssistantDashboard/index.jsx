import { useState, useRef } from 'react'
import Sidebar from '../../components/Sidebar'
import { useFileStore } from '../../context/FileStore'
import TeacherProfile from '../../components/TeacherProfile'
import "./style.css"

const sidebarItems = [
  { id: 'overview',    icon: '🏠', label: 'Overview' },
  { id: 'calendar',    icon: '📅', label: 'Calendar' },
  { id: 'tasks',       icon: '✅', label: 'Task Monitoring' },
  { id: 'attendance',  icon: '📋', label: 'Teacher Attendance' },
  { id: 'performance', icon: '📈', label: 'Performance Report' },
  { id: 'files',       icon: '📎', label: 'Received Files' },
]

const teachers = [
  { name: 'Mr. Ali',    subject: 'Math',    tasks: 8, done: 7, att: 95, img: 'https://i.pravatar.cc/80?img=13',
    id:'T001', age:34, gender:'Male', phone:'+1 555-0201', email:'ali@hidaya.edu', experience:'8 years', department:'Mathematics', attendance:'95%', tasksCompleted:'87%', rating:4.7, status:'Active',
    branch:'Main Campus', currentTopic:'Quadratic Equations — Chapter 5',
    classes:['Grade 7A','Grade 8B','Grade 9A'],
    subjects:[{name:'Algebra',score:92},{name:'Geometry',score:88},{name:'Calculus',score:85}],
    history:[{term:'Term 1 2025',attendance:'93%',tasks:'82%'},{term:'Term 2 2025',attendance:'94%',tasks:'85%'},{term:'Term 1 2026',attendance:'95%',tasks:'87%'}] },
  { name: 'Ms. Sara',   subject: 'Science', tasks: 6, done: 6, att: 100, img: 'https://i.pravatar.cc/80?img=44',
    id:'T002', age:29, gender:'Female', phone:'+1 555-0202', email:'sara@hidaya.edu', experience:'5 years', department:'Sciences', attendance:'100%', tasksCompleted:'100%', rating:4.9, status:'Active',
    branch:'Main Campus', currentTopic:'Cell Division — Mitosis & Meiosis',
    classes:['Grade 8A','Grade 9B'],
    subjects:[{name:'Biology',score:96},{name:'Chemistry',score:94},{name:'Physics',score:90}],
    history:[{term:'Term 1 2025',attendance:'98%',tasks:'96%'},{term:'Term 2 2025',attendance:'100%',tasks:'98%'},{term:'Term 1 2026',attendance:'100%',tasks:'100%'}] },
  { name: 'Mr. Omar',   subject: 'English', tasks: 9, done: 5, att: 88, img: 'https://i.pravatar.cc/80?img=59',
    id:'T003', age:41, gender:'Male', phone:'+1 555-0203', email:'omar@hidaya.edu', experience:'14 years', department:'Languages', attendance:'88%', tasksCompleted:'55%', rating:3.8, status:'On Leave',
    branch:'North Branch', currentTopic:'Essay Writing — Argumentative Style',
    classes:['Grade 7B','Grade 8A'],
    subjects:[{name:'Grammar',score:80},{name:'Literature',score:75},{name:'Writing',score:72}],
    history:[{term:'Term 1 2025',attendance:'90%',tasks:'70%'},{term:'Term 2 2025',attendance:'89%',tasks:'62%'},{term:'Term 1 2026',attendance:'88%',tasks:'55%'}] },
  { name: 'Ms. Fatima', subject: 'History', tasks: 7, done: 7, att: 92, img: 'https://i.pravatar.cc/80?img=47',
    id:'T004', age:36, gender:'Female', phone:'+1 555-0204', email:'fatima@hidaya.edu', experience:'9 years', department:'Humanities', attendance:'92%', tasksCompleted:'100%', rating:4.6, status:'Active',
    branch:'Main Campus', currentTopic:'The Ottoman Empire — Rise and Fall',
    classes:['Grade 9A','Grade 9B'],
    subjects:[{name:'World History',score:90},{name:'Islamic History',score:95},{name:'Geography',score:88}],
    history:[{term:'Term 1 2025',attendance:'90%',tasks:'95%'},{term:'Term 2 2025',attendance:'91%',tasks:'98%'},{term:'Term 1 2026',attendance:'92%',tasks:'100%'}] },
]

const schedule = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const periods  = ['8:00', '9:00', '10:00', '11:00', '12:00']
const timetableData = {
  'Mr. Ali':    { color: '#7c3aed', bg: '#ede9fe' },
  'Ms. Sara':   { color: '#0891b2', bg: '#e0f2fe' },
  'Mr. Omar':   { color: '#d97706', bg: '#fef3c7' },
  'Ms. Fatima': { color: '#16a34a', bg: '#dcfce7' },
}
const subjectMap = [
  ['Math','Science','English','History','PE'],
  ['Arabic','Math','Science','PE','History'],
  ['English','History','Math','Science','Arabic'],
  ['PE','Arabic','History','Math','Science'],
  ['Science','English','PE','Arabic','Math'],
]
const teacherMap = [
  ['Mr. Ali','Ms. Sara','Mr. Omar','Ms. Fatima','Mr. Ali'],
  ['Ms. Fatima','Mr. Ali','Ms. Sara','Mr. Omar','Ms. Sara'],
  ['Mr. Omar','Ms. Fatima','Mr. Ali','Ms. Sara','Ms. Fatima'],
  ['Ms. Sara','Mr. Omar','Ms. Fatima','Mr. Ali','Mr. Omar'],
  ['Mr. Ali','Ms. Sara','Mr. Omar','Ms. Fatima','Mr. Ali'],
]

function AttachModal({ target, onClose, onSend }) {
  const fileRef = useRef()
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')
  const [permission, setPermission] = useState('view')
  const [sent, setSent] = useState(false)

  const handleSend = () => {
    if (!file) return
    onSend({ file, message, permission, target, status: 'pending', id: Date.now() })
    setSent(true)
    setTimeout(onClose, 1800)
  }

  return (
    <div className="af-overlay" onClick={onClose}>
      <div className="af-modal" onClick={e => e.stopPropagation()}>
        {sent ? (
          <div className="af-sent">
            <div className="af-sent-icon">✅</div>
            <div className="af-sent-title">File Sent!</div>
            <div className="af-sent-sub">Pending acceptance by {target.name}</div>
          </div>
        ) : (
          <>
            <div className="af-modal-header">
              <div className="af-modal-icon">📎</div>
              <div>
                <div className="af-modal-title">Attach File</div>
                <div className="af-modal-sub">Sending to <strong>{target.name}</strong></div>
              </div>
              <button className="af-close" onClick={onClose}>✕</button>
            </div>
            <div className="af-modal-body">
              <div className="af-field">
                <label>📁 Select File</label>
                <div className={`af-dropzone ${file ? 'has-file' : ''}`} onClick={() => fileRef.current.click()}>
                  {file ? (
                    <div className="af-file-info">
                      <span className="af-file-icon">📄</span>
                      <div>
                        <div className="af-file-name">{file.name}</div>
                        <div className="af-file-size">{(file.size/1024).toFixed(1)} KB</div>
                      </div>
                      <button className="af-file-remove" onClick={e=>{e.stopPropagation();setFile(null)}}>✕</button>
                    </div>
                  ) : (
                    <div className="af-dropzone-empty">
                      <span>📂</span><span>Click to browse</span>
                      <span className="af-dropzone-hint">PDF, DOCX, XLSX, PNG, JPG</span>
                    </div>
                  )}
                </div>
                <input ref={fileRef} type="file" style={{display:'none'}} onChange={e=>setFile(e.target.files[0])} />
              </div>
              <div className="af-field">
                <label>💬 Message (optional)</label>
                <textarea placeholder="Add a note..." value={message} onChange={e=>setMessage(e.target.value)} rows={3} />
              </div>
              <div className="af-field">
                <label>🔐 Permission</label>
                <div className="af-perm-row">
                  <button className={`af-perm-btn ${permission==='view'?'active':''}`} onClick={()=>setPermission('view')}>👁️ View Only</button>
                  <button className={`af-perm-btn ${permission==='download'?'active':''}`} onClick={()=>setPermission('download')}>⬇️ Download</button>
                </div>
              </div>
              <div className="af-modal-actions">
                <button className="af-cancel" onClick={onClose}>Cancel</button>
                <button className="af-send" onClick={handleSend} disabled={!file}><span>📤</span> Send File</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default function AssistantDashboard() {  const [active, setActive] = useState('overview')
  const [editMode, setEditMode] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState(null)
  const { files, updateStatus, sendFile } = useFileStore()
  const myFiles = files.filter(f => f.target?.id?.startsWith('A'))
  const [profileTeacher, setProfileTeacher] = useState(null)
  const [attachTarget, setAttachTarget] = useState(null)

  const renderContent = () => {
    switch (active) {

      case 'overview': return (
        <div className="dash-content page-enter">
          {/* Hero */}
          <div className="ast-hero">
            <div className="ast-hero-pattern" />
            <div className="ast-hero-inner">
              <div className="ast-hero-left">
                <div className="ast-hero-badge">👨‍💼 Assistant Portal</div>
                <h1>Assistant Dashboard</h1>
                <p>Monitor teachers, manage schedules and track performance</p>
                <div className="ast-hero-date">
                  📅 {new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}
                </div>
              </div>
              <div className="ast-hero-stats">
                <div className="ast-hero-stat"><span>12</span>Teachers</div>
                <div className="ast-hero-div" />
                <div className="ast-hero-stat"><span>26/30</span>Tasks Done</div>
                <div className="ast-hero-div" />
                <div className="ast-hero-stat"><span>94%</span>Attendance</div>
              </div>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="ast-stats-grid">
            {[
              { color:'#7c3aed', bg:'#ede9fe', icon:'👨‍🏫', value:'12',    label:'Total Teachers',   trend:null },
              { color:'#0891b2', bg:'#e0f2fe', icon:'✅',   value:'26/30', label:'Tasks Completed',  trend:'+4 today' },
              { color:'#16a34a', bg:'#dcfce7', icon:'📋',   value:'94%',   label:'Avg Attendance',   trend:'+1%' },
              { color:'#d97706', bg:'#fef3c7', icon:'📅',   value:'5',     label:'Active Schedules', trend:null },
            ].map(s => (
              <div key={s.label} className="ast-stat-card" style={{'--sc':s.color,'--sbg':s.bg}}>
                <div className="ast-stat-icon-box">{s.icon}</div>
                <div className="ast-stat-body">
                  <div className="ast-stat-value">{s.value}</div>
                  <div className="ast-stat-label">{s.label}</div>
                  {s.trend && <div className="ast-stat-trend">↑ {s.trend}</div>}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Action Cards */}
          <div className="ast-section-label">Quick Actions</div>
          <div className="ast-actions-grid">
            {[
              { icon:'📅', title:'Calendar Management', desc:'Weekly schedule, timetables, teacher assignments', color:'#7c3aed', bg:'#ede9fe' },
              { icon:'✅', title:'Task Monitoring',     desc:'View and confirm teacher task completion',         color:'#0891b2', bg:'#e0f2fe' },
              { icon:'📋', title:'Teacher Attendance',  desc:'Compare schedule vs actual attendance',            color:'#16a34a', bg:'#dcfce7' },
              { icon:'📈', title:'Performance Report',  desc:'Attendance rate, task rate, rankings',             color:'#d97706', bg:'#fef3c7', locked:true },
            ].map(c => (
              <div key={c.title} className={`ast-action-card${c.locked?' ast-locked':''}`} style={{'--ac':c.color,'--abg':c.bg}}>
                <div className="ast-action-icon">{c.icon}</div>
                <div className="ast-action-body">
                  <div className="ast-action-title">{c.title}</div>
                  <div className="ast-action-desc">{c.desc}</div>
                </div>
                {c.locked
                  ? <span className="ast-lock-chip">🔒 Read-Only</span>
                  : <span className="ast-action-arrow">→</span>
                }
              </div>
            ))}
          </div>
        </div>
      )

      case 'calendar': return (
        <div className="dash-content page-enter">
          <div className="ast-page-header">
            <h2 className="ast-page-title">📅 Weekly Schedule</h2>
            <div className="ast-cal-actions">
              <span className="ast-page-badge">Week of Apr 14 – 18</span>
              <button className={`ast-edit-btn ${editMode ? 'active' : ''}`} onClick={() => setEditMode(!editMode)}>
                <span className="ast-edit-icon">{editMode ? '✓' : '✏️'}</span>
                <span>{editMode ? 'Done Editing' : 'Edit Schedule'}</span>
              </button>
            </div>
          </div>
          {editMode && (
            <div className="ast-edit-banner">
              <div className="ast-edit-banner-icon">✨</div>
              <div>
                <div className="ast-edit-banner-title">Edit Mode Active</div>
                <div className="ast-edit-banner-text">Click any time slot to assign a teacher and subject</div>
              </div>
            </div>
          )}
          <div className="ast-timetable-wrap">
            <div className="ast-tt">
              <div className="ast-tt-head">
                <div className="ast-tt-time-col">Time</div>
                {schedule.map(d => <div key={d} className="ast-tt-day">{d}</div>)}
              </div>
              {periods.map((p, pi) => (
                <div key={p} className="ast-tt-row">
                  <div className="ast-tt-time">{p}</div>
                  {schedule.map((d, di) => {
                    const subj = subjectMap[pi][di]
                    const teacher = teacherMap[pi][di]
                    const style = timetableData[teacher]
                    return (
                      <div
                        key={d}
                        className={`ast-tt-slot ${editMode ? 'editable' : ''}`}
                        style={{'--tc':style.color,'--tbg':style.bg}}
                        onClick={() => editMode && setSelectedSlot({period:p,day:d,pi,di})}
                      >
                        <span className="ast-tt-subj">{subj}</span>
                        <span className="ast-tt-teacher">{teacher.split(' ')[1]}</span>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="ast-tt-legend">
            {Object.entries(timetableData).map(([name, s]) => (
              <div key={name} className="ast-legend-item">
                <span className="ast-legend-dot" style={{background:s.color}} />
                <span>{name}</span>
              </div>
            ))}
          </div>

          {/* Edit Modal */}
          {selectedSlot && (
            <div className="ast-modal-overlay" onClick={() => setSelectedSlot(null)}>
              <div className="ast-modal-card" onClick={e => e.stopPropagation()}>
                <div className="ast-modal-header">
                  <div className="ast-modal-icon">📝</div>
                  <div>
                    <h3 className="ast-modal-title">Edit Time Slot</h3>
                    <div className="ast-modal-subtitle">
                      {selectedSlot.day} at {selectedSlot.period}
                    </div>
                  </div>
                  <button className="ast-modal-close" onClick={() => setSelectedSlot(null)}>✕</button>
                </div>

                <div className="ast-modal-body">
                  <div className="ast-form-group">
                    <label>📚 Subject</label>
                    <select defaultValue={subjectMap[selectedSlot.pi][selectedSlot.di]}>
                      <option>Mathematics</option>
                      <option>Science</option>
                      <option>English</option>
                      <option>Arabic</option>
                      <option>History</option>
                      <option>PE</option>
                    </select>
                  </div>

                  <div className="ast-form-group">
                    <label>👨‍🏫 Assign Teacher</label>
                    <select defaultValue={teacherMap[selectedSlot.pi][selectedSlot.di]}>
                      {Object.keys(timetableData).map(t => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div className="ast-modal-actions">
                    <button className="ast-modal-cancel" onClick={() => setSelectedSlot(null)}>
                      Cancel
                    </button>
                    <button className="ast-modal-save" onClick={() => setSelectedSlot(null)}>
                      <span>💾</span>
                      <span>Save Changes</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )

      case 'tasks': return (
        <div className="dash-content page-enter">
          <div className="ast-page-header">
            <h2 className="ast-page-title">✅ Task Monitoring</h2>
            <span className="ast-page-badge">{teachers.filter(t=>t.done===t.tasks).length}/{teachers.length} Complete</span>
          </div>
          <div className="ast-task-list">
            {teachers.map((t, i) => {
              const pct = Math.round((t.done / t.tasks) * 100)
              const complete = t.done === t.tasks
              return (
                <div key={t.name} className="ast-task-card">
                  <img src={t.img} alt={t.name} className="ast-task-avatar" />
                  <div className="ast-task-info">
                    <div className="ast-task-name">{t.name}</div>
                    <div className="ast-task-subject">{t.subject}</div>
                  </div>
                  <div className="ast-task-progress">
                    <div className="ast-task-bar-wrap">
                      <div className="ast-task-bar" style={{width:`${pct}%`, background: complete ? '#16a34a' : '#7c3aed'}} />
                    </div>
                    <div className="ast-task-nums">{t.done}/{t.tasks} tasks</div>
                  </div>
                  <span className={`ast-task-badge ${complete ? 'complete' : 'partial'}`}>
                    {complete ? '✅ Complete' : '⏳ In Progress'}
                  </span>
                  <button className="ast-profile-btn" onClick={() => setProfileTeacher(t)}>👤 Profile</button>
                </div>
              )
            })}
          </div>
        </div>
      )

      case 'attendance': return (
        <div className="dash-content page-enter">
          <div className="ast-page-header">
            <h2 className="ast-page-title">📋 Teacher Attendance</h2>
            <span className="ast-page-badge">Current Term</span>
          </div>
          <div className="ast-att-list">
            {teachers.map(t => {
              const actual = Math.round(t.att * 0.2)
              const color = t.att >= 95 ? '#16a34a' : t.att >= 88 ? '#d97706' : '#dc2626'
              return (
                <div key={t.name} className="ast-att-card">
                  <img src={t.img} alt={t.name} className="ast-task-avatar" />
                  <div className="ast-task-info">
                    <div className="ast-task-name">{t.name}</div>
                    <div className="ast-task-subject">{t.subject}</div>
                  </div>
                  <div className="ast-att-meta">
                    <div className="ast-att-row-item"><span>Scheduled</span><strong>20 days</strong></div>
                    <div className="ast-att-row-item"><span>Attended</span><strong>{actual} days</strong></div>
                  </div>
                  <div className="ast-att-rate-wrap">
                    <svg width="56" height="56" viewBox="0 0 56 56">
                      <circle cx="28" cy="28" r="22" fill="none" stroke="#e2e8f0" strokeWidth="6"/>
                      <circle cx="28" cy="28" r="22" fill="none" stroke={color} strokeWidth="6"
                        strokeDasharray={`${(t.att/100)*138.2} 138.2`} strokeLinecap="round"
                        transform="rotate(-90 28 28)"/>
                      <text x="28" y="32" textAnchor="middle" fontSize="10" fontWeight="800" fill={color}>{t.att}%</text>
                    </svg>
                  </div>
                  <div className="ast-att-btns">
                    <button className="ast-profile-btn" onClick={() => setProfileTeacher(t)}>👤 Manage</button>
                    <button className="ast-attach-btn" onClick={() => setAttachTarget(t)}>📎 Attach</button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )

      case 'performance': return (
        <div className="dash-content page-enter">
          <div className="ast-page-header">
            <h2 className="ast-page-title">📈 Performance Report</h2>
            <span className="ast-readonly-badge">🔒 Read-Only</span>
          </div>
          <div className="ast-perf-list">
            {[...teachers]
              .sort((a,b) => (b.att + (b.done/b.tasks)*100) - (a.att + (a.done/a.tasks)*100))
              .map((t, i) => {
                const score = Math.round((t.att + (t.done/t.tasks)*100) / 2)
                const medals = ['🥇','🥈','🥉','4️⃣']
                return (
                  <div key={t.name} className="ast-perf-card">
                    <div className="ast-perf-rank">{medals[i]}</div>
                    <img src={t.img} alt={t.name} className="ast-task-avatar" />
                    <div className="ast-task-info">
                      <div className="ast-task-name">{t.name}</div>
                      <div className="ast-task-subject">{t.subject}</div>
                    </div>
                    <div className="ast-perf-metrics">
                      <div className="ast-perf-metric"><span>Attendance</span><strong style={{color:'#0891b2'}}>{t.att}%</strong></div>
                      <div className="ast-perf-metric"><span>Tasks</span><strong style={{color:'#7c3aed'}}>{t.done}/{t.tasks}</strong></div>
                      <div className="ast-perf-metric"><span>Score</span><strong style={{color:'#d97706'}}>{score}</strong></div>
                    </div>
                    <div className="ast-perf-bar-wrap">
                      <div className="ast-perf-bar" style={{width:`${score}%`}} />
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      )

      case 'files': return (
        <div className="dash-content page-enter">
          <div className="ast-page-header">
            <h2 className="ast-page-title">📎 Received Files</h2>
            <span className="ast-page-badge">{myFiles.length} file{myFiles.length !== 1 ? 's' : ''}</span>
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
      <Sidebar role="assistant" items={sidebarItems} active={active} onSelect={setActive} />
      <main className="dashboard-main">
        {renderContent()}
        {profileTeacher && <TeacherProfile teacher={profileTeacher} role="assistant" onClose={() => setProfileTeacher(null)} />}
        {attachTarget && <AttachModal target={attachTarget} onClose={() => setAttachTarget(null)} onSend={(d) => sendFile(d)} />}
      </main>
    </div>
  )
}
