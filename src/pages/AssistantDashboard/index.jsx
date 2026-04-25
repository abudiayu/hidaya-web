import { useState, useRef } from 'react'
import Sidebar from '../../components/Sidebar'
import { useFileStore } from '../../context/FileStore'
import { useTeacherStore } from '../../context/TeacherStore'
import TeacherProfile from '../../components/TeacherProfile'
import "./style.css"

const sidebarItems = [
  { id: 'overview',    icon: '🏠', label: 'Overview' },
  { id: 'calendar',    icon: '📅', label: 'Calendar' },
  { id: 'tasks',       icon: '✅', label: 'Task Monitoring' },
  { id: 'attendance',  icon: '📋', label: 'Teacher Attendance' },
  { id: 'performance', icon: '📈', label: 'Performance Report' },
  { id: 'students',    icon: '👨‍🎓', label: 'Students' },
  { id: 'results',     icon: '🎓', label: 'Student Results' },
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

// Default grade & class per slot (5 periods × 5 days)
const defaultClassMap = [
  [{grade:'8',cls:'A'},{grade:'8',cls:'B'},{grade:'9',cls:'A'},{grade:'7',cls:'C'},{grade:'8',cls:'A'}],
  [{grade:'7',cls:'B'},{grade:'9',cls:'A'},{grade:'8',cls:'C'},{grade:'9',cls:'B'},{grade:'7',cls:'A'}],
  [{grade:'9',cls:'B'},{grade:'7',cls:'A'},{grade:'8',cls:'A'},{grade:'8',cls:'C'},{grade:'9',cls:'A'}],
  [{grade:'8',cls:'C'},{grade:'9',cls:'B'},{grade:'7',cls:'A'},{grade:'8',cls:'B'},{grade:'7',cls:'C'}],
  [{grade:'7',cls:'A'},{grade:'8',cls:'A'},{grade:'9',cls:'C'},{grade:'7',cls:'B'},{grade:'8',cls:'B'}],
]

const allStudents = [
  { id:'S001', name:'Ali Hassan',    grade:'Grade 8', avg:'87%', rank:1, attendance:'94%', status:'Active',
    img:'https://i.pravatar.cc/120?img=12', age:14, gender:'Male',   phone:'+1 555-0101', email:'ali.hassan@hidaya.edu',
    subjects:[{name:'Mathematics',score:90,grade:'A'},{name:'Science',score:85,grade:'A-'},{name:'English',score:88,grade:'A'},{name:'Arabic',score:92,grade:'A+'},{name:'History',score:80,grade:'B+'}],
    history:[{term:'Term 1 2025',avg:'80%',rank:3},{term:'Term 2 2025',avg:'84%',rank:2},{term:'Term 1 2026',avg:'87%',rank:1}] },
  { id:'S002', name:'Sara Ahmed',    grade:'Grade 8', avg:'82%', rank:2, attendance:'98%', status:'Active',
    img:'https://i.pravatar.cc/120?img=45', age:13, gender:'Female', phone:'+1 555-0102', email:'sara.ahmed@hidaya.edu',
    subjects:[{name:'Mathematics',score:78,grade:'B+'},{name:'Science',score:84,grade:'A-'},{name:'English',score:88,grade:'A'},{name:'Arabic',score:80,grade:'B+'},{name:'History',score:82,grade:'A-'}],
    history:[{term:'Term 1 2025',avg:'76%',rank:4},{term:'Term 2 2025',avg:'79%',rank:3},{term:'Term 1 2026',avg:'82%',rank:2}] },
  { id:'S003', name:'Omar Khalid',   grade:'Grade 9', avg:'79%', rank:3, attendance:'88%', status:'Active',
    img:'https://i.pravatar.cc/120?img=33', age:15, gender:'Male',   phone:'+1 555-0103', email:'omar.khalid@hidaya.edu',
    subjects:[{name:'Mathematics',score:75,grade:'B'},{name:'Science',score:80,grade:'B+'},{name:'English',score:82,grade:'A-'},{name:'Arabic',score:78,grade:'B+'},{name:'History',score:79,grade:'B+'}],
    history:[{term:'Term 1 2025',avg:'72%',rank:5},{term:'Term 2 2025',avg:'76%',rank:4},{term:'Term 1 2026',avg:'79%',rank:3}] },
  { id:'S004', name:'Fatima Noor',   grade:'Grade 9', avg:'91%', rank:1, attendance:'97%', status:'Active',
    img:'https://i.pravatar.cc/120?img=47', age:15, gender:'Female', phone:'+1 555-0104', email:'fatima.noor@hidaya.edu',
    subjects:[{name:'Mathematics',score:95,grade:'A+'},{name:'Science',score:92,grade:'A+'},{name:'English',score:89,grade:'A'},{name:'Arabic',score:94,grade:'A+'},{name:'History',score:88,grade:'A'}],
    history:[{term:'Term 1 2025',avg:'85%',rank:2},{term:'Term 2 2025',avg:'88%',rank:1},{term:'Term 1 2026',avg:'91%',rank:1}] },
  { id:'S005', name:'Yusuf Ibrahim', grade:'Grade 7', avg:'74%', rank:4, attendance:'85%', status:'Active',
    img:'https://i.pravatar.cc/120?img=68', age:12, gender:'Male',   phone:'+1 555-0105', email:'yusuf.ibrahim@hidaya.edu',
    subjects:[{name:'Mathematics',score:70,grade:'B-'},{name:'Science',score:75,grade:'B'},{name:'English',score:78,grade:'B+'},{name:'Arabic',score:72,grade:'B'},{name:'History',score:74,grade:'B'}],
    history:[{term:'Term 1 2025',avg:'68%',rank:6},{term:'Term 2 2025',avg:'71%',rank:5},{term:'Term 1 2026',avg:'74%',rank:4}] },
  { id:'S006', name:'Aisha Malik',   grade:'Grade 7', avg:'88%', rank:1, attendance:'96%', status:'Active',
    img:'https://i.pravatar.cc/120?img=49', age:12, gender:'Female', phone:'+1 555-0106', email:'aisha.malik@hidaya.edu',
    subjects:[{name:'Mathematics',score:90,grade:'A'},{name:'Science',score:87,grade:'A'},{name:'English',score:91,grade:'A+'},{name:'Arabic',score:88,grade:'A'},{name:'History',score:85,grade:'A'}],
    history:[{term:'Term 1 2025',avg:'82%',rank:2},{term:'Term 2 2025',avg:'85%',rank:1},{term:'Term 1 2026',avg:'88%',rank:1}] },
]

function StudentViewModal({ student, onClose }) {
  const avg = Math.round(student.subjects.reduce((a,s)=>a+s.score,0)/student.subjects.length)
  return (
    <div className="svm-overlay" onClick={onClose}>
      <div className="svm-modal" onClick={e=>e.stopPropagation()}>
        <button className="svm-close" onClick={onClose}>✕</button>

        {/* Header */}
        <div className="svm-header">
          <div className="svm-header-pattern" />
          <div className="svm-header-inner">
            <div className="svm-avatar-wrap">
              <img src={student.img} alt={student.name} className="svm-avatar" />
              <span className="svm-status-dot" />
            </div>
            <div className="svm-identity">
              <h2>{student.name}</h2>
              <div className="svm-chips">
                <span className="svm-chip grade">{student.grade}</span>
                <span className="svm-chip id">{student.id}</span>
                <span className="svm-chip active">✓ {student.status}</span>
              </div>
              <div className="svm-contact">
                <span>📧 {student.email}</span>
                <span>📞 {student.phone}</span>
                <span>🎂 Age {student.age} · {student.gender}</span>
              </div>
            </div>
            <div className="svm-header-stats">
              <div className="svm-hstat" style={{'--hc':'#0891b2'}}>
                <div className="svm-hstat-val">#{student.rank}</div>
                <div className="svm-hstat-lbl">Class Rank</div>
              </div>
              <div className="svm-hstat" style={{'--hc':'#16a34a'}}>
                <div className="svm-hstat-val">{student.attendance}</div>
                <div className="svm-hstat-lbl">Attendance</div>
              </div>
              <div className="svm-hstat" style={{'--hc':'#d97706'}}>
                <div className="svm-hstat-val">{avg}%</div>
                <div className="svm-hstat-lbl">Avg Score</div>
              </div>
            </div>
          </div>
        </div>

        <div className="svm-body">
          <div className="svm-grid">
            {/* Grades */}
            <div className="svm-section">
              <div className="svm-section-title">📊 Subject Grades</div>
              <div className="svm-grades">
                {student.subjects.map(s => (
                  <div key={s.name} className="svm-grade-row">
                    <span className="svm-subj">{s.name}</span>
                    <div className="svm-bar-wrap">
                      <div className="svm-bar" style={{width:`${s.score}%`}} />
                    </div>
                    <span className="svm-score">{s.score}%</span>
                    <span className={`svm-badge svm-${s.grade.replace('+','p').replace('-','m')}`}>{s.grade}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* History + Donut */}
            <div className="svm-section">
              <div className="svm-section-title">📈 Performance History</div>
              <div className="svm-history">
                {student.history.map((h,i) => (
                  <div key={h.term} className="svm-hist-row">
                    <div className="svm-hist-num">{i+1}</div>
                    <div className="svm-hist-info">
                      <div className="svm-hist-term">{h.term}</div>
                      <div className="svm-hist-bar-wrap">
                        <div className="svm-hist-bar" style={{width:h.avg}} />
                      </div>
                    </div>
                    <div className="svm-hist-right">
                      <div className="svm-hist-avg">{h.avg}</div>
                      <div className="svm-hist-rank">Rank #{h.rank}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="svm-donut-wrap">
                <svg width="100" height="100" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#e2e8f0" strokeWidth="10"/>
                  <circle cx="50" cy="50" r="38" fill="none" stroke="#0891b2" strokeWidth="10"
                    strokeDasharray={`${(avg/100)*238.8} 238.8`} strokeLinecap="round"
                    transform="rotate(-90 50 50)"/>
                  <text x="50" y="55" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0891b2">{avg}%</text>
                </svg>
                <div className="svm-donut-label">Overall Average</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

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

export default function AssistantDashboard() {
  const [active, setActive] = useState('overview')
  const [editMode, setEditMode] = useState(false)
  const [selectedSlot, setSelectedSlot] = useState(null)
  // Mutable timetable state — starts from the static data
  const [liveSubjectMap, setLiveSubjectMap] = useState(subjectMap.map(r => [...r]))
  const [liveTeacherMap, setLiveTeacherMap] = useState(teacherMap.map(r => [...r]))
  const [liveClassMap, setLiveClassMap] = useState(
    defaultClassMap.map(r => r.map(c => ({ ...c })))
  )
  const [slotSubject, setSlotSubject] = useState('')
  const [slotTeacher, setSlotTeacher] = useState('')
  const [slotGrade, setSlotGrade] = useState('')
  const [slotClass, setSlotClass] = useState('')
  const { files, updateStatus, sendFile } = useFileStore()
  const myFiles = files.filter(f => f.target?.id?.startsWith('A'))
  const { studentResults, confirmedAttendance } = useTeacherStore()
  const [profileTeacher, setProfileTeacher] = useState(null)
  const [attachTarget, setAttachTarget] = useState(null)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [studentSearch, setStudentSearch] = useState('')
  const [scheduleSearch, setScheduleSearch] = useState('')

  const renderContent = () => {
    switch (active) {

      case 'overview': return (
        <div className="dash-content page-enter">
          {/* Hero */}
          <div className="ast-hero">
            <div className="ast-hero-pattern" />
            <div className="ast-hero-inner">
              <div className="ast-hero-left">
                <div className="ast-hero-badge"> Assistant Portal</div>
                <h1>Assistant Dashboard</h1>
                <p>Monitor teachers, manage schedules and track performance</p>
                <div className="ast-hero-date">
                  ▦ {new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}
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
              { color:'#7c3aed', bg:'#ede9fe', icon:'❖', value:'12',    label:'Total Teachers',   trend:null },
              { color:'#0891b2', bg:'#e0f2fe', icon:'✅',   value:'26/30', label:'Tasks Completed',  trend:'+4 today' },
              { color:'#16a34a', bg:'#dcfce7', icon:'📋',   value:'94%',   label:'Avg Attendance',   trend:'+1%' },
              { color:'#d97706', bg:'#fef3c7', icon:'▦',   value:'5',     label:'Active Schedules', trend:null },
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

          {/* Search bar */}
          <div className="ast-sched-search-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" style={{color:'#94a3b8',flexShrink:0}}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              className="ast-sched-search"
              type="text"
              placeholder="Search teacher attendance (e.g. Mr. Ali)..."
              value={scheduleSearch}
              onChange={e => setScheduleSearch(e.target.value)}
            />
            {scheduleSearch && (
              <button className="ast-sched-clear" onClick={() => setScheduleSearch('')}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="12" height="12"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            )}
          </div>
          {scheduleSearch && (
            <div className="ast-sched-search-hint">
              Showing attendance for: <strong>{scheduleSearch}</strong>
              {Object.entries(timetableData).some(([n]) => n.toLowerCase().includes(scheduleSearch.toLowerCase())) ? '' : ' — no match found'}
            </div>
          )}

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
                    const subj = liveSubjectMap[pi][di]
                    const teacher = liveTeacherMap[pi][di]
                    const style = timetableData[teacher] || timetableData['Mr. Ali']
                    const teacherId = Object.keys(timetableData).indexOf(teacher) >= 0
                      ? `T00${Object.keys(timetableData).indexOf(teacher) + 1}` : null
                    const todayStr = new Date().toISOString().split('T')[0]
                    const isConfirmed = teacherId && confirmedAttendance.has(`${teacherId}|${todayStr}`)
                    const isHighlighted = scheduleSearch &&
                      teacher.toLowerCase().includes(scheduleSearch.toLowerCase())
                    const isDimmed = scheduleSearch &&
                      !teacher.toLowerCase().includes(scheduleSearch.toLowerCase())
                    return (
                      <div
                        key={d}
                        className={`ast-tt-slot ${editMode ? 'editable' : ''} ${isHighlighted ? 'att-highlighted' : ''} ${isDimmed ? 'att-dimmed' : ''}`}
                        style={{'--tc':style.color,'--tbg':style.bg}}
                        onClick={() => {
                          if (editMode) {
                            setSlotSubject(liveSubjectMap[pi][di])
                            setSlotTeacher(liveTeacherMap[pi][di])
                            setSlotGrade(liveClassMap[pi][di].grade)
                            setSlotClass(liveClassMap[pi][di].cls)
                            setSelectedSlot({period:p,day:d,pi,di})
                          }
                        }}
                      >
                        <span className="ast-tt-subj">{subj}</span>
                        <span className="ast-tt-teacher">
                          {teacher.split(' ')[1]}
                          {isConfirmed && (
                            <span className="ast-att-confirmed-badge" title="Attendance confirmed">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="9" height="9"><polyline points="20 6 9 17 4 12"/></svg>
                            </span>
                          )}
                        </span>
                        {(liveClassMap[pi][di].grade || liveClassMap[pi][di].cls) && (
                          <span className="ast-tt-class-chip">
                            {liveClassMap[pi][di].grade && `Gr.${liveClassMap[pi][di].grade}`}
                            {liveClassMap[pi][di].grade && liveClassMap[pi][di].cls && <span className="ast-tt-chip-sep">·</span>}
                            {liveClassMap[pi][di].cls && `Cls ${liveClassMap[pi][di].cls}`}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
          <div className="ast-tt-legend">
            {Object.entries(timetableData).map(([name, s], i) => {
              const tid = `T00${i + 1}`
              const todayStr = new Date().toISOString().split('T')[0]
              const confirmed = confirmedAttendance.has(`${tid}|${todayStr}`)
              return (
                <div key={name} className="ast-legend-item">
                  <span className="ast-legend-dot" style={{background:s.color}} />
                  <span>{name}</span>
                  {confirmed && (
                    <span className="ast-legend-confirmed">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="11" height="11"><polyline points="20 6 9 17 4 12"/></svg>
                      Confirmed
                    </span>
                  )}
                </div>
              )
            })}
          </div>

          {/* Attendance Confirmation Log */}
          {confirmedAttendance.size > 0 && (
            <div className="ast-confirm-log">
              <div className="ast-confirm-log-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/></svg>
                Attendance Confirmations
                <span className="ast-confirm-log-count">{confirmedAttendance.size}</span>
              </div>
              <div className="ast-confirm-log-list">
                {[...confirmedAttendance.values()].map(entry => (
                  <div key={`${entry.teacherId}|${entry.date}`} className="ast-confirm-log-row">
                    <div className="ast-confirm-log-avatar">
                      {entry.teacherName.split(' ').map(w => w[0]).join('').slice(0,2)}
                    </div>
                    <div className="ast-confirm-log-info">
                      <span className="ast-confirm-log-name">{entry.teacherName}</span>
                      <span className="ast-confirm-log-meta">
                        {entry.subject} · {new Date(entry.date).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}
                      </span>
                    </div>
                    <div className="ast-confirm-log-right">
                      <span className="ast-confirm-log-time">{entry.confirmedAt}</span>
                      <span className="ast-confirm-log-badge">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="11" height="11"><polyline points="20 6 9 17 4 12"/></svg>
                        Confirmed
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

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
                    <select value={slotSubject} onChange={e => setSlotSubject(e.target.value)}>
                      {['Mathematics','Science','English','Arabic','History','PE'].map(s => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="ast-form-group">
                    <label>👨‍🏫 Assign Teacher</label>
                    <select value={slotTeacher} onChange={e => setSlotTeacher(e.target.value)}>
                      {Object.keys(timetableData).map(t => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div className="ast-form-row">
                    <div className="ast-form-group">
                      <label>🎓 Grade</label>
                      <select value={slotGrade} onChange={e => setSlotGrade(e.target.value)}>
                        <option value="">— Select —</option>
                        {['1','2','3','4','5','6','7','8','9','10','11','12'].map(g => (
                          <option key={g} value={g}>Grade {g}</option>
                        ))}
                      </select>
                    </div>
                    <div className="ast-form-group">
                      <label>🏫 Class</label>
                      <select value={slotClass} onChange={e => setSlotClass(e.target.value)}>
                        <option value="">— Select —</option>
                        {['A','B','C','D','E'].map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="ast-modal-actions">
                    <button className="ast-modal-cancel" onClick={() => setSelectedSlot(null)}>
                      Cancel
                    </button>
                    <button className="ast-modal-save" onClick={() => {
                      const { pi, di } = selectedSlot
                      setLiveSubjectMap(prev => {
                        const next = prev.map(r => [...r])
                        next[pi][di] = slotSubject
                        return next
                      })
                      setLiveTeacherMap(prev => {
                        const next = prev.map(r => [...r])
                        next[pi][di] = slotTeacher
                        return next
                      })
                      setLiveClassMap(prev => {
                        const next = prev.map(r => r.map(c => ({...c})))
                        next[pi][di] = { grade: slotGrade, cls: slotClass }
                        return next
                      })
                      setSelectedSlot(null)
                    }}>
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

      case 'students': {
        const filtered = allStudents.filter(s =>
          s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
          s.id.toLowerCase().includes(studentSearch.toLowerCase()) ||
          s.grade.toLowerCase().includes(studentSearch.toLowerCase())
        )
        return (
          <div className="dash-content page-enter">
            <div className="ast-page-header">
              <h2 className="ast-page-title">👨‍🎓 Students</h2>
              <span className="ast-page-badge">{allStudents.length} students</span>
            </div>

            {/* Search */}
            <div className="asl-search-wrap">
              <span className="asl-search-icon">🔍</span>
              <input
                className="asl-search-input"
                type="text"
                placeholder="Search by name, ID or grade..."
                value={studentSearch}
                onChange={e => setStudentSearch(e.target.value)}
              />
              {studentSearch && (
                <button className="asl-search-clear" onClick={() => setStudentSearch('')}>✕</button>
              )}
            </div>
            <div className="asl-result-count">{filtered.length} student{filtered.length !== 1 ? 's' : ''} found</div>

            {filtered.length === 0 ? (
              <div className="rf-empty">
                <div className="rf-empty-icon">😕</div>
                <div className="rf-empty-title">No students match "{studentSearch}"</div>
              </div>
            ) : (
              <div className="asl-list">
                {filtered.map(s => {
                  const avg = Math.round(s.subjects.reduce((a,sub)=>a+sub.score,0)/s.subjects.length)
                  return (
                    <div key={s.id} className="asl-card">
                      <img src={s.img} alt={s.name} className="asl-avatar" />
                      <div className="asl-info">
                        <div className="asl-name">{s.name}</div>
                        <div className="asl-meta">{s.id} · {s.grade}</div>
                      </div>
                      <div className="asl-stats">
                        <div className="asl-stat">
                          <span>Avg</span>
                          <strong style={{color:'#0891b2'}}>{avg}%</strong>
                        </div>
                        <div className="asl-stat">
                          <span>Rank</span>
                          <strong style={{color:'#d97706'}}>#{s.rank}</strong>
                        </div>
                        <div className="asl-stat">
                          <span>Att.</span>
                          <strong style={{color:'#16a34a'}}>{s.attendance}</strong>
                        </div>
                      </div>
                      <button className="asl-view-btn" onClick={() => setSelectedStudent(s)}>
                        👁️ View
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      }

      case 'results': return (
        <div className="dash-content page-enter">
          <div className="ast-page-header">
            <h2 className="ast-page-title">🎓 Student Results</h2>
            <span className="ast-page-badge">{studentResults.length} subject{studentResults.length !== 1 ? 's' : ''} submitted</span>
          </div>

          {studentResults.length === 0 ? (
            <div className="rf-empty">
              <div className="rf-empty-icon">📭</div>
              <div className="rf-empty-title">No results submitted yet</div>
              <div className="rf-empty-sub">Results will appear here once teachers submit CA marks</div>
            </div>
          ) : (
            studentResults.map(r => (
              <div key={r.subject} className="asr-subject-block">
                <div className="asr-subject-header">
                  <div className="asr-subject-left">
                    <span className="asr-subject-icon">📚</span>
                    <div>
                      <div className="asr-subject-name">{r.subject}</div>
                      <div className="asr-subject-meta">By {r.teacherName} · Submitted {r.submittedAt}</div>
                    </div>
                  </div>
                  <span className="asr-readonly-chip">🔒 Read-Only</span>
                </div>

                <div className="asr-table">
                  <div className="asr-table-head">
                    <span>Student</span>
                    <span>CA Parts</span>
                    <span>CA /50</span>
                    <span>Exam /50</span>
                    <span>Total /100</span>
                    <span>Grade</span>
                  </div>
                  {r.students.map(s => {
                    const total = s.ca + (s.exam || 0)
                    const grade = total >= 90 ? 'A+' : total >= 80 ? 'A' : total >= 70 ? 'B+' : total >= 60 ? 'B' : total >= 50 ? 'C' : 'F'
                    const gc = total >= 80 ? '#16a34a' : total >= 60 ? '#0891b2' : total >= 50 ? '#d97706' : '#dc2626'
                    return (
                      <div key={s.name} className="asr-table-row">
                        <span className="asr-student-name">{s.name}</span>
                        <div className="asr-parts" data-label="CA Parts">
                          {s.parts.filter(p => p !== null && p !== '').map((p, i) => (
                            <span key={i} className="asr-part-chip">{p}</span>
                          ))}
                        </div>
                        <div className="asr-ca-cell" data-label="CA /50">
                          <span className="asr-ca-val">{s.ca}</span>
                          <div className="asr-ca-bar-wrap">
                            <div className="asr-ca-bar" style={{ width: `${(s.ca/50)*100}%` }} />
                          </div>
                        </div>
                        <span className="asr-exam-cell" data-label="Exam /50">
                          {s.exam !== null ? s.exam : <span className="asr-pending">⏳ Pending</span>}
                        </span>
                        <span className="asr-total-val" data-label="Total" style={{ color: gc }}>{total}</span>
                        <span className="asr-grade-badge" data-label="Grade" style={{ background: `${gc}18`, color: gc }}>{grade}</span>
                      </div>
                    )
                  })}
                </div>

                <div className="asr-summary-row">
                  <div className="asr-summary-stat">
                    <span>Class Avg CA</span>
                    <strong>{Math.round(r.students.reduce((a,s)=>a+s.ca,0)/r.students.length)}/50</strong>
                  </div>
                  <div className="asr-summary-stat">
                    <span>Highest CA</span>
                    <strong>{Math.max(...r.students.map(s=>s.ca))}/50</strong>
                  </div>
                  <div className="asr-summary-stat">
                    <span>Lowest CA</span>
                    <strong>{Math.min(...r.students.map(s=>s.ca))}/50</strong>
                  </div>
                  <div className="asr-summary-stat">
                    <span>Students</span>
                    <strong>{r.students.length}</strong>
                  </div>
                </div>
              </div>
            ))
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
        {selectedStudent && <StudentViewModal student={selectedStudent} onClose={() => setSelectedStudent(null)} />}
      </main>
    </div>
  )
}
