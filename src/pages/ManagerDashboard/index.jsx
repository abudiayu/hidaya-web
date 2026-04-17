import { useState, useRef } from 'react'
import Sidebar from '../../components/Sidebar'
import { useFileStore } from '../../context/FileStore'
import TeacherProfile from '../../components/TeacherProfile'
import './style.css'

const sidebarItems = [
  { id: 'overview',   icon: '🏠', label: 'Overview' },
  { id: 'students',   icon: '👨‍🎓', label: 'Students' },
  { id: 'teachers',   icon: '👨‍🏫', label: 'Teachers' },
  { id: 'assistants', icon: '👨‍💼', label: 'Assistants' },
  { id: 'tasks',      icon: '📌', label: 'Assign Tasks' },
  { id: 'reports',    icon: '📊', label: 'Reports' },
]

const students = [
  { id:'S001', name:'Ali Hassan',    grade:'Grade 8', avg:'87%', rank:1, img:'https://i.pravatar.cc/120?img=12', age:14, gender:'Male',   phone:'+1 555-0101', email:'ali.hassan@hidaya.edu',    attendance:'94%', status:'Active',
    subjects:[{name:'Mathematics',score:90,grade:'A'},{name:'Science',score:85,grade:'A-'},{name:'English',score:88,grade:'A'},{name:'Arabic',score:92,grade:'A+'},{name:'History',score:80,grade:'B+'}],
    history:[{term:'Term 1 2025',avg:'80%',rank:3},{term:'Term 2 2025',avg:'84%',rank:2},{term:'Term 1 2026',avg:'87%',rank:1}] },
  { id:'S002', name:'Sara Ahmed',    grade:'Grade 8', avg:'82%', rank:2, img:'https://i.pravatar.cc/120?img=45', age:13, gender:'Female', phone:'+1 555-0102', email:'sara.ahmed@hidaya.edu',    attendance:'98%', status:'Active',
    subjects:[{name:'Mathematics',score:78,grade:'B+'},{name:'Science',score:84,grade:'A-'},{name:'English',score:88,grade:'A'},{name:'Arabic',score:80,grade:'B+'},{name:'History',score:82,grade:'A-'}],
    history:[{term:'Term 1 2025',avg:'76%',rank:4},{term:'Term 2 2025',avg:'79%',rank:3},{term:'Term 1 2026',avg:'82%',rank:2}] },
  { id:'S003', name:'Omar Khalid',   grade:'Grade 9', avg:'79%', rank:3, img:'https://i.pravatar.cc/120?img=33', age:15, gender:'Male',   phone:'+1 555-0103', email:'omar.khalid@hidaya.edu',   attendance:'88%', status:'Active',
    subjects:[{name:'Mathematics',score:75,grade:'B'},{name:'Science',score:80,grade:'B+'},{name:'English',score:82,grade:'A-'},{name:'Arabic',score:78,grade:'B+'},{name:'History',score:79,grade:'B+'}],
    history:[{term:'Term 1 2025',avg:'72%',rank:5},{term:'Term 2 2025',avg:'76%',rank:4},{term:'Term 1 2026',avg:'79%',rank:3}] },
  { id:'S004', name:'Fatima Noor',   grade:'Grade 9', avg:'91%', rank:1, img:'https://i.pravatar.cc/120?img=47', age:15, gender:'Female', phone:'+1 555-0104', email:'fatima.noor@hidaya.edu',   attendance:'97%', status:'Active',
    subjects:[{name:'Mathematics',score:95,grade:'A+'},{name:'Science',score:92,grade:'A+'},{name:'English',score:89,grade:'A'},{name:'Arabic',score:94,grade:'A+'},{name:'History',score:88,grade:'A'}],
    history:[{term:'Term 1 2025',avg:'85%',rank:2},{term:'Term 2 2025',avg:'88%',rank:1},{term:'Term 1 2026',avg:'91%',rank:1}] },
  { id:'S005', name:'Yusuf Ibrahim', grade:'Grade 7', avg:'74%', rank:4, img:'https://i.pravatar.cc/120?img=68', age:12, gender:'Male',   phone:'+1 555-0105', email:'yusuf.ibrahim@hidaya.edu', attendance:'85%', status:'Active',
    subjects:[{name:'Mathematics',score:70,grade:'B-'},{name:'Science',score:75,grade:'B'},{name:'English',score:78,grade:'B+'},{name:'Arabic',score:72,grade:'B'},{name:'History',score:74,grade:'B'}],
    history:[{term:'Term 1 2025',avg:'68%',rank:6},{term:'Term 2 2025',avg:'71%',rank:5},{term:'Term 1 2026',avg:'74%',rank:4}] },
]

const teachers = [
  { id:'T001', name:'Mr. Ali',  subject:'Math',    status:'Active',   img:'https://i.pravatar.cc/120?img=13', age:34, gender:'Male',   phone:'+1 555-0201', email:'ali@hidaya.edu',  experience:'8 years',  department:'Mathematics', attendance:'95%', tasksCompleted:'87%', rating:4.7,
    branch:'Main Campus', currentTopic:'Quadratic Equations — Chapter 5',
    classes:['Grade 7A','Grade 8B','Grade 9A'],
    subjects:[{name:'Algebra',score:92},{name:'Geometry',score:88},{name:'Calculus',score:85}],
    history:[{term:'Term 1 2025',attendance:'93%',tasks:'82%'},{term:'Term 2 2025',attendance:'94%',tasks:'85%'},{term:'Term 1 2026',attendance:'95%',tasks:'87%'}] },
  { id:'T002', name:'Ms. Sara', subject:'Science', status:'Active',   img:'https://i.pravatar.cc/120?img=44', age:29, gender:'Female', phone:'+1 555-0202', email:'sara@hidaya.edu', experience:'5 years',  department:'Sciences',    attendance:'100%',tasksCompleted:'100%',rating:4.9,
    branch:'Main Campus', currentTopic:'Cell Division — Mitosis & Meiosis',
    classes:['Grade 8A','Grade 9B'],
    subjects:[{name:'Biology',score:96},{name:'Chemistry',score:94},{name:'Physics',score:90}],
    history:[{term:'Term 1 2025',attendance:'98%',tasks:'96%'},{term:'Term 2 2025',attendance:'100%',tasks:'98%'},{term:'Term 1 2026',attendance:'100%',tasks:'100%'}] },
  { id:'T003', name:'Mr. Omar', subject:'English', status:'On Leave', img:'https://i.pravatar.cc/120?img=59', age:41, gender:'Male',   phone:'+1 555-0203', email:'omar@hidaya.edu', experience:'14 years', department:'Languages',   attendance:'88%', tasksCompleted:'55%', rating:3.8,
    branch:'North Branch', currentTopic:'Essay Writing — Argumentative Style',
    classes:['Grade 7B','Grade 8A'],
    subjects:[{name:'Grammar',score:80},{name:'Literature',score:75},{name:'Writing',score:72}],
    history:[{term:'Term 1 2025',attendance:'90%',tasks:'70%'},{term:'Term 2 2025',attendance:'89%',tasks:'62%'},{term:'Term 1 2026',attendance:'88%',tasks:'55%'}] },
]

const assistants = [
  { id:'A001', name:'Khalid Omar', role:'Senior Assistant', status:'Active', img:'https://i.pravatar.cc/120?img=51', age:27, gender:'Male',   phone:'+1 555-0301', email:'khalid.omar@hidaya.edu', experience:'4 years', department:'Academic Affairs',
    attendance:'96%', tasksCompleted:'92%', rating:4.5,
    responsibilities:['Teacher Monitoring','Timetable Management','Task Coordination','Report Compilation'],
    history:[{term:'Term 1 2025',attendance:'94%',tasks:'88%'},{term:'Term 2 2025',attendance:'95%',tasks:'90%'},{term:'Term 1 2026',attendance:'96%',tasks:'92%'}] },
  { id:'A002', name:'Noor Fatima',  role:'Junior Assistant', status:'Active', img:'https://i.pravatar.cc/120?img=48', age:23, gender:'Female', phone:'+1 555-0302', email:'noor.fatima@hidaya.edu',  experience:'1 year',  department:'Student Affairs',
    attendance:'98%', tasksCompleted:'95%', rating:4.8,
    responsibilities:['Student Records','Attendance Tracking','Parent Communication','Event Coordination'],
    history:[{term:'Term 1 2025',attendance:'97%',tasks:'91%'},{term:'Term 2 2025',attendance:'98%',tasks:'93%'},{term:'Term 1 2026',attendance:'98%',tasks:'95%'}] },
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
                <div className="af-modal-sub">Sending to <strong>{target.name}</strong> · {target.role || target.subject}</div>
              </div>
              <button className="af-close" onClick={onClose}>✕</button>
            </div>

            <div className="af-modal-body">
              {/* File Upload */}
              <div className="af-field">
                <label>📁 Select File</label>
                <div
                  className={`af-dropzone ${file ? 'has-file' : ''}`}
                  onClick={() => fileRef.current.click()}
                >
                  {file ? (
                    <div className="af-file-info">
                      <span className="af-file-icon">📄</span>
                      <div>
                        <div className="af-file-name">{file.name}</div>
                        <div className="af-file-size">{(file.size / 1024).toFixed(1)} KB</div>
                      </div>
                      <button className="af-file-remove" onClick={e => { e.stopPropagation(); setFile(null) }}>✕</button>
                    </div>
                  ) : (
                    <div className="af-dropzone-empty">
                      <span>📂</span>
                      <span>Click to browse or drop file here</span>
                      <span className="af-dropzone-hint">PDF, DOCX, XLSX, PNG, JPG</span>
                    </div>
                  )}
                </div>
                <input ref={fileRef} type="file" style={{display:'none'}} onChange={e => setFile(e.target.files[0])} />
              </div>

              {/* Message */}
              <div className="af-field">
                <label>💬 Message (optional)</label>
                <textarea
                  placeholder="Add a note for the receiver..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  rows={3}
                />
              </div>

              {/* Permission */}
              <div className="af-field">
                <label>🔐 Permission</label>
                <div className="af-perm-row">
                  <button
                    className={`af-perm-btn ${permission === 'view' ? 'active' : ''}`}
                    onClick={() => setPermission('view')}
                  >
                    👁️ View Only
                  </button>
                  <button
                    className={`af-perm-btn ${permission === 'download' ? 'active' : ''}`}
                    onClick={() => setPermission('download')}
                  >
                    ⬇️ Download Allowed
                  </button>
                </div>
              </div>

              <div className="af-modal-actions">
                <button className="af-cancel" onClick={onClose}>Cancel</button>
                <button className="af-send" onClick={handleSend} disabled={!file}>
                  <span>📤</span> Send File
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function PendingFilesPanel({ files, onAction }) {
  if (!files.length) return null
  return (
    <div className="af-pending-panel">
      <div className="af-pending-title">📬 Pending File Requests</div>
      {files.map(f => (
        <div key={f.id} className={`af-pending-item ${f.status}`}>
          <div className="af-pending-left">
            <span className="af-pending-icon">📄</span>
            <div>
              <div className="af-pending-name">{f.file.name}</div>
              <div className="af-pending-meta">
                To: <strong>{f.target.name}</strong> · {f.permission === 'view' ? '👁️ View Only' : '⬇️ Download'} ·
                <span className={`af-status-chip af-status-${f.status}`}> {f.status === 'pending' ? '⏳ Pending' : f.status === 'accepted' ? '✅ Accepted' : '❌ Rejected'}</span>
              </div>
              {f.message && <div className="af-pending-msg">"{f.message}"</div>}
            </div>
          </div>
          {f.status === 'pending' && (
            <div className="af-pending-actions">
              <button className="af-accept" onClick={() => onAction(f.id, 'accepted')}>Accept</button>
              <button className="af-reject" onClick={() => onAction(f.id, 'rejected')}>Reject</button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function Stars({ rating }) {
  return (
    <div className="teacher-rating">
      <span className="rating-stars">{Array.from({length:5},(_,i)=>i<Math.floor(rating)?'★':'☆').join('')}</span>
      <span className="rating-val">{rating} / 5.0</span>
    </div>
  )
}

function StudentModal({ student, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e=>e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-profile">
          <img src={student.img} alt={student.name} className="modal-avatar" style={{borderColor:'#0891b2'}} />
          <div className="modal-profile-info">
            <h2>{student.name}</h2>
            <div className="modal-meta-row">
              <span className="modal-id-tag">{student.id}</span>
              <span className="modal-grade-tag">{student.grade}</span>
              <span className={`modal-status ${student.status==='Active'?'active':''}`}>{student.status}</span>
            </div>
            <div className="modal-contact">
              <span>📧 {student.email}</span>
              <span>📞 {student.phone}</span>
              <span>🎂 Age {student.age} • {student.gender}</span>
            </div>
          </div>
        </div>
        <div className="modal-stats-row">
          <div className="modal-stat-box" style={{'--mc':'#0891b2'}}><div className="modal-stat-val">{student.avg}</div><div className="modal-stat-lbl">Avg Score</div></div>
          <div className="modal-stat-box" style={{'--mc':'#d97706'}}><div className="modal-stat-val">#{student.rank}</div><div className="modal-stat-lbl">Class Rank</div></div>
          <div className="modal-stat-box" style={{'--mc':'#16a34a'}}><div className="modal-stat-val">{student.attendance}</div><div className="modal-stat-lbl">Attendance</div></div>
        </div>
        <div className="modal-section">
          <div className="modal-section-title">📊 Subject Grades</div>
          <div className="modal-subjects">
            {student.subjects.map(s=>(
              <div key={s.name} className="modal-subject-row">
                <span className="modal-subj-name">{s.name}</span>
                <div className="modal-bar-wrap"><div className="modal-bar" style={{width:`${s.score}%`}} /></div>
                <span className="modal-subj-score">{s.score}%</span>
                <span className={`modal-grade-badge grade-${s.grade.replace('+','p').replace('-','m')}`}>{s.grade}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="modal-section">
          <div className="modal-section-title">📈 Performance History</div>
          <div className="modal-history">
            {student.history.map(h=>(
              <div key={h.term} className="modal-history-row">
                <span className="modal-hist-term">{h.term}</span>
                <span className="modal-hist-avg">{h.avg}</span>
                <span className="modal-hist-rank">Rank #{h.rank}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function TeacherModal({ teacher, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e=>e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-profile">
          <img src={teacher.img} alt={teacher.name} className="modal-avatar" style={{borderColor:'#1a73e8'}} />
          <div className="modal-profile-info">
            <h2>{teacher.name}</h2>
            <div className="modal-meta-row">
              <span className="modal-id-tag">{teacher.id}</span>
              <span className="modal-grade-tag" style={{background:'#dbeafe',color:'#1e40af'}}>{teacher.subject}</span>
              <span className={`modal-status ${teacher.status==='Active'?'active':''}`}>{teacher.status}</span>
            </div>
            <div className="modal-contact">
              <span>📧 {teacher.email}</span>
              <span>📞 {teacher.phone}</span>
              <span>🎂 Age {teacher.age} • {teacher.gender} • {teacher.experience}</span>
              <span>🏢 {teacher.department}</span>
            </div>
            <Stars rating={teacher.rating} />
          </div>
        </div>
        <div className="modal-stats-row">
          <div className="modal-stat-box" style={{'--mc':'#1a73e8'}}><div className="modal-stat-val">{teacher.attendance}</div><div className="modal-stat-lbl">Attendance</div></div>
          <div className="modal-stat-box" style={{'--mc':'#00c896'}}><div className="modal-stat-val">{teacher.tasksCompleted}</div><div className="modal-stat-lbl">Tasks Done</div></div>
          <div className="modal-stat-box" style={{'--mc':'#d97706'}}><div className="modal-stat-val">{teacher.classes.length}</div><div className="modal-stat-lbl">Classes</div></div>
        </div>
        <div className="modal-section">
          <div className="modal-section-title">🏫 Assigned Classes</div>
          <div className="teacher-classes">{teacher.classes.map(c=><span key={c} className="teacher-class-chip">{c}</span>)}</div>
        </div>
        <div className="modal-section">
          <div className="modal-section-title">📊 Subject Performance</div>
          <div className="modal-subjects">
            {teacher.subjects.map(s=>(
              <div key={s.name} className="modal-subject-row">
                <span className="modal-subj-name">{s.name}</span>
                <div className="modal-bar-wrap"><div className="modal-bar" style={{width:`${s.score}%`,background:'linear-gradient(90deg,#1a73e8,#60a5fa)'}} /></div>
                <span className="modal-subj-score">{s.score}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="modal-section">
          <div className="modal-section-title">📈 Term History</div>
          <div className="modal-history">
            {teacher.history.map(h=>(
              <div key={h.term} className="modal-history-row">
                <span className="modal-hist-term">{h.term}</span>
                <span className="modal-hist-avg" style={{color:'#1a73e8'}}>Att: {h.attendance}</span>
                <span className="modal-hist-rank">Tasks: {h.tasks}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function AssistantModal({ assistant, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e=>e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-profile">
          <img src={assistant.img} alt={assistant.name} className="modal-avatar" style={{borderColor:'#7c3aed'}} />
          <div className="modal-profile-info">
            <h2>{assistant.name}</h2>
            <div className="modal-meta-row">
              <span className="modal-id-tag">{assistant.id}</span>
              <span className="modal-grade-tag" style={{background:'#ede9fe',color:'#7c3aed'}}>{assistant.role}</span>
              <span className="modal-status active">{assistant.status}</span>
            </div>
            <div className="modal-contact">
              <span>📧 {assistant.email}</span>
              <span>📞 {assistant.phone}</span>
              <span>🎂 Age {assistant.age} • {assistant.gender} • {assistant.experience}</span>
              <span>🏢 {assistant.department}</span>
            </div>
            <Stars rating={assistant.rating} />
          </div>
        </div>
        <div className="modal-stats-row">
          <div className="modal-stat-box" style={{'--mc':'#7c3aed'}}><div className="modal-stat-val">{assistant.attendance}</div><div className="modal-stat-lbl">Attendance</div></div>
          <div className="modal-stat-box" style={{'--mc':'#00c896'}}><div className="modal-stat-val">{assistant.tasksCompleted}</div><div className="modal-stat-lbl">Tasks Done</div></div>
          <div className="modal-stat-box" style={{'--mc':'#d97706'}}><div className="modal-stat-val">{assistant.responsibilities.length}</div><div className="modal-stat-lbl">Duties</div></div>
        </div>
        <div className="modal-section">
          <div className="modal-section-title">📋 Responsibilities</div>
          <div className="teacher-classes">{assistant.responsibilities.map(r=><span key={r} className="asst-duty-chip">{r}</span>)}</div>
        </div>
        <div className="modal-section">
          <div className="modal-section-title">📈 Term History</div>
          <div className="modal-history">
            {assistant.history.map(h=>(
              <div key={h.term} className="modal-history-row">
                <span className="modal-hist-term">{h.term}</span>
                <span className="modal-hist-avg" style={{color:'#7c3aed'}}>Att: {h.attendance}</span>
                <span className="modal-hist-rank">Tasks: {h.tasks}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ManagerDashboard() {
  const [active, setActive] = useState('overview')
  const [taskForm, setTaskForm] = useState({ assignee:'', task:'', due:'' })
  const [tasks, setTasks] = useState([])
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [selectedTeacher, setSelectedTeacher] = useState(null)
  const [profileTeacher, setProfileTeacher] = useState(null)
  const [selectedAssistant, setSelectedAssistant] = useState(null)
  const [attachTarget, setAttachTarget] = useState(null)
  const [roleFilter, setRoleFilter] = useState('all')
  const { files: pendingFiles, sendFile, updateStatus } = useFileStore()

  const handleSendFile = (fileData) => sendFile(fileData)
  const handleFileAction = (id, status) => updateStatus(id, status)
  const [studentSearch, setStudentSearch] = useState('')

  const addTask = () => {
    if (taskForm.assignee && taskForm.task) {
      setTasks([...tasks, { ...taskForm, id: Date.now() }])
      setTaskForm({ assignee:'', task:'', due:'' })
    }
  }

  const renderContent = () => {
    switch (active) {
      case 'overview': return (
        <div className="dash-content page-enter">

          {/* Hero Banner */}
          <div className="ov-hero">
            <div className="ov-hero-pattern" />
            <div className="ov-hero-content">
              <div className="ov-hero-left">
                <div className="ov-hero-badge">🏢 Manager Portal</div>
                <h1 className="ov-hero-title">Manager Dashboard</h1>
                <p className="ov-hero-sub">Manage students, staff and academic data</p>
                <div className="ov-hero-date">
                  📅 {new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}
                </div>
              </div>
              <div className="ov-hero-right">
                <div className="ov-hero-stat"><span>248</span>Students</div>
                <div className="ov-hero-divider" />
                <div className="ov-hero-stat"><span>18</span>Teachers</div>
                <div className="ov-hero-divider" />
                <div className="ov-hero-stat"><span>83%</span>Performance</div>
              </div>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="ov-stats-grid">
            {[
              { sc:'#0891b2', bg:'#e0f2fe', img:'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=100&h=100&fit=crop', label:'Total Students', value:'248', trend:'↑ +12 this term', pts:[200,215,220,230,240,248] },
              { sc:'#7c3aed', bg:'#ede9fe', img:'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=100&h=100&fit=crop', label:'Teachers',        value:'18',  trend:null,             pts:[14,15,16,16,17,18] },
              { sc:'#0d9488', bg:'#ccfbf1', img:'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop', label:'Assistants',      value:'6',   trend:null,             pts:[4,4,5,5,6,6] },
              { sc:'#d97706', bg:'#fef3c7', img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop', label:'Avg Performance', value:'83%', trend:'↑ +2%',          pts:[72,75,78,80,83,87] },
            ].map(s => {
              const max = Math.max(...s.pts), min = Math.min(...s.pts)
              const pts = s.pts.map((v,i) => `${(i/(s.pts.length-1))*100},${40-((v-min)/(max-min||1))*32}`)
              return (
                <div key={s.label} className="ov-stat-card" style={{'--sc':s.sc,'--sbg':s.bg}}>
                  <div className="ov-stat-top">
                    <div className="ov-stat-img"><img src={s.img} alt={s.label} /></div>
                    <div className="ov-stat-info">
                      <div className="ov-stat-value">{s.value}</div>
                      <div className="ov-stat-label">{s.label}</div>
                      {s.trend && <div className="ov-stat-trend">{s.trend}</div>}
                    </div>
                  </div>
                  <svg viewBox="0 0 100 44" className="ov-mini-line" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id={`mg-${s.sc.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={s.sc} stopOpacity="0.2"/>
                        <stop offset="100%" stopColor={s.sc} stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                    <polygon points={`0,44 ${pts.join(' ')} 100,44`} fill={`url(#mg-${s.sc.replace('#','')})`}/>
                    <polyline points={pts.join(' ')} fill="none" stroke={s.sc} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )
            })}
          </div>

          {/* Action Cards */}
          <div className="ov-section-label">Quick Actions</div>
          <div className="ov-actions-grid">
            {[
              { icon:'👨‍🎓', title:'Manage Students',      desc:'Add, edit, view student records',       ac:'#0891b2', bg:'#e0f2fe' },
              { icon:'👨‍🏫', title:'Manage Teachers',      desc:'Teacher profiles and assignments',       ac:'#7c3aed', bg:'#ede9fe' },
              { icon:'👨‍💼', title:'Manage Assistants',    desc:'Assistant roles and monitoring',         ac:'#0d9488', bg:'#ccfbf1' },
              { icon:'📌',   title:'Assign Tasks',         desc:'Delegate tasks to staff members',        ac:'#d97706', bg:'#fef3c7' },
              { icon:'✅',   title:'Approve Academic Data',desc:'Review and approve submitted data',      ac:'#16a34a', bg:'#dcfce7' },
              { icon:'📊',   title:'View All Reports',     desc:'Student & teacher performance',          ac:'#64748b', bg:'#f1f5f9', locked:true },
            ].map(c => (
              <div key={c.title} className={`ov-action-card${c.locked?' ov-locked':''}`} style={{'--ac':c.ac,'--abg':c.bg}}>
                <div className="ov-action-icon-wrap"><span>{c.icon}</span></div>
                <div className="ov-action-body">
                  <div className="ov-action-title">{c.title}</div>
                  <div className="ov-action-desc">{c.desc}</div>
                </div>
                {c.locked
                  ? <span className="ov-lock-chip">🔒 Read-Only</span>
                  : <span className="ov-action-arrow">→</span>
                }
              </div>
            ))}
          </div>
        </div>
      )

      case 'students': return (
        <div className="dash-content page-enter">
          <div className="mgr-list-header">
            <h2 className="mgr-section-title">👨‍🎓 Student Management</h2>
            <div className="mgr-search-wrap">
              <span className="mgr-search-icon">🔍</span>
              <input
                className="mgr-search-input"
                type="text"
                placeholder="Search by name, ID or grade..."
                value={studentSearch}
                onChange={e => setStudentSearch(e.target.value)}
              />
              {studentSearch && (
                <button className="mgr-search-clear" onClick={() => setStudentSearch('')}>✕</button>
              )}
            </div>
          </div>
          <div className="mgr-search-meta">
            {(() => {
              const filtered = students.filter(s =>
                s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
                s.id.toLowerCase().includes(studentSearch.toLowerCase()) ||
                s.grade.toLowerCase().includes(studentSearch.toLowerCase())
              )
              return (
                <>
                  <span>{filtered.length} student{filtered.length !== 1 ? 's' : ''} found</span>
                  <div className="mgr-list">
                    {filtered.length === 0 ? (
                      <div className="mgr-no-results">
                        <span>😕</span>
                        <p>No students match "<strong>{studentSearch}</strong>"</p>
                      </div>
                    ) : filtered.map(s => (
                      <div key={s.id} className="mgr-list-item">
                        <img src={s.img} alt={s.name} className="mgr-avatar" />
                        <div className="mgr-item-info">
                          <div className="mgr-item-name">{s.name}</div>
                          <div className="mgr-item-meta">{s.id} • {s.grade}</div>
                        </div>
                        <div className="mgr-item-stats">
                          <div className="mgr-item-stat"><span className="mgr-stat-label-sm">Avg</span><span className="mgr-stat-value-sm">{s.avg}</span></div>
                          <div className="mgr-item-stat"><span className="mgr-stat-label-sm">Rank</span><span className="mgr-stat-value-sm rank">#{s.rank}</span></div>
                        </div>
                        <button className="mgr-item-btn" onClick={() => setSelectedStudent(s)}>View</button>
                      </div>
                    ))}
                  </div>
                </>
              )
            })()}
          </div>
        </div>
      )

      case 'teachers': return (
        <div className="dash-content page-enter">
          <div className="mgr-list-header">
            <h2 className="mgr-section-title">👨‍🏫 Teacher Management</h2>
            <div className="af-role-filter">
              {['all','teachers','assistants'].map(r => (
                <button key={r} className={`af-filter-btn ${roleFilter===r?'active':''}`} onClick={() => setRoleFilter(r)}>
                  {r === 'all' ? '🌐 All' : r === 'teachers' ? '👨‍🏫 Teachers' : '👨‍💼 Assistants'}
                </button>
              ))}
            </div>
          </div>
          <PendingFilesPanel files={pendingFiles.filter(f=>f.target.id?.startsWith('T'))} onAction={handleFileAction} />
          <div className="mgr-list">
            {teachers.map(t=>(
              <div key={t.id} className="mgr-list-item">
                <img src={t.img} alt={t.name} className="mgr-avatar" />
                <div className="mgr-item-info">
                  <div className="mgr-item-name">{t.name}</div>
                  <div className="mgr-item-meta">{t.id} • {t.subject}</div>
                </div>
                <span className={`mgr-status-badge ${t.status==='Active'?'active':'leave'}`}>{t.status}</span>
                <div className="mgr-item-btns">
                  <button className="mgr-item-btn tp-profile-btn" onClick={()=>setProfileTeacher(t)}>👤 Profile</button>
                  <button className="mgr-item-btn" onClick={()=>setSelectedTeacher(t)}>Manage</button>
                  <button className="af-attach-btn" onClick={()=>setAttachTarget(t)}>📎 Attach</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )

      case 'assistants': return (
        <div className="dash-content page-enter">
          <div className="mgr-list-header">
            <h2 className="mgr-section-title">👨‍💼 Assistant Management</h2>
            <div className="af-role-filter">
              {['all','teachers','assistants'].map(r => (
                <button key={r} className={`af-filter-btn ${roleFilter===r?'active':''}`} onClick={() => setRoleFilter(r)}>
                  {r === 'all' ? '🌐 All' : r === 'teachers' ? '👨‍🏫 Teachers' : '👨‍💼 Assistants'}
                </button>
              ))}
            </div>
          </div>
          <PendingFilesPanel files={pendingFiles.filter(f=>f.target.id?.startsWith('A'))} onAction={handleFileAction} />
          <div className="mgr-list">
            {assistants.map(a=>(
              <div key={a.id} className="mgr-list-item">
                <img src={a.img} alt={a.name} className="mgr-avatar" />
                <div className="mgr-item-info">
                  <div className="mgr-item-name">{a.name}</div>
                  <div className="mgr-item-meta">{a.id} • {a.role}</div>
                </div>
                <span className="mgr-status-badge active">{a.status}</span>
                <div className="mgr-item-btns">
                  <button className="mgr-item-btn" onClick={()=>setSelectedAssistant(a)}>Manage</button>
                  <button className="af-attach-btn" onClick={()=>setAttachTarget(a)}>📎 Attach</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )

      case 'tasks': return (
        <div className="dash-content page-enter">
          <h2 className="mgr-section-title">📌 Assign Tasks</h2>
          <div className="mgr-form-card">
            <div className="mgr-form-group">
              <label>Assign To</label>
              <select value={taskForm.assignee} onChange={e=>setTaskForm({...taskForm,assignee:e.target.value})}>
                <option value="">Select staff member</option>
                <option>Mr. Ali (Teacher)</option>
                <option>Ms. Sara (Teacher)</option>
                <option>Khalid Omar (Assistant)</option>
              </select>
            </div>
            <div className="mgr-form-group">
              <label>Task Description</label>
              <input type="text" placeholder="e.g. Submit weekly report" value={taskForm.task} onChange={e=>setTaskForm({...taskForm,task:e.target.value})} />
            </div>
            <div className="mgr-form-group">
              <label>Due Date</label>
              <input type="date" value={taskForm.due} onChange={e=>setTaskForm({...taskForm,due:e.target.value})} />
            </div>
            <button className="mgr-submit-btn" onClick={addTask}>Assign Task</button>
          </div>
          {tasks.length > 0 && (
            <div className="mgr-tasks-list">
              <h3>Assigned Tasks</h3>
              {tasks.map(t=>(
                <div key={t.id} className="mgr-task-item">
                  <div className="mgr-task-assignee">{t.assignee}</div>
                  <div className="mgr-task-desc">{t.task}</div>
                  {t.due && <div className="mgr-task-due">Due: {t.due}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      )

      case 'reports': return (
        <div className="dash-content page-enter">
          <h2 className="mgr-section-title">📊 Reports</h2>
          <div className="mgr-readonly-notice">🔒 Reports are READ-ONLY</div>

          {/* Stat Summary Row */}
          <div className="rpt-summary-row">
            {[
              { icon:'👨‍🎓', label:'Student Performance', value:'83%', trend:'+2%', color:'#0891b2' },
              { icon:'👨‍🏫', label:'Teacher Task Rate',    value:'91%', trend:'+5%', color:'#7c3aed' },
              { icon:'📋',   label:'Attendance Rate',      value:'94%', trend:'+1%', color:'#16a34a' },
              { icon:'🏆',   label:'Top Class',            value:'9A',  trend:'',    color:'#d97706' },
            ].map(s=>(
              <div key={s.label} className="rpt-summary-card" style={{'--rc':s.color}}>
                <div className="rpt-summary-icon">{s.icon}</div>
                <div className="rpt-summary-value">{s.value}</div>
                <div className="rpt-summary-label">{s.label}</div>
                {s.trend && <div className="rpt-summary-trend">↑ {s.trend}</div>}
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="rpt-charts-row">

            {/* Line Chart — Student Performance Trend */}
            <div className="rpt-chart-card">
              <div className="rpt-chart-header">
                <div>
                  <div className="rpt-chart-title">📈 Student Performance Trend</div>
                  <div className="rpt-chart-sub">Monthly avg score — Jan to Jun 2026</div>
                </div>
                <span className="rpt-chart-badge" style={{background:'#e0f2fe',color:'#0891b2'}}>+11pts</span>
              </div>
              <svg viewBox="0 0 400 120" className="rpt-svg" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0891b2" stopOpacity="0.25"/>
                    <stop offset="100%" stopColor="#0891b2" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                <polygon points="0,120 0,88 67,80 133,72 200,64 267,52 333,44 400,28 400,120" fill="url(#lg1)"/>
                <polyline points="0,88 67,80 133,72 200,64 267,52 333,44 400,28" fill="none" stroke="#0891b2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                {[[0,88],[67,80],[133,72],[200,64],[267,52],[333,44],[400,28]].map(([x,y],i)=>(
                  <circle key={i} cx={x} cy={y} r="5" fill="#0891b2" stroke="#fff" strokeWidth="2"/>
                ))}
                {[['Jan',72],['Feb',75],['Mar',78],['Apr',80],['May',83],['Jun',87]].map(([m,v],i)=>(
                  <text key={m} x={i*80+4} y="115" fontSize="10" fill="#94a3b8">{m} {v}%</text>
                ))}
              </svg>
            </div>

            {/* Bar Chart — Teacher Task Completion */}
            <div className="rpt-chart-card">
              <div className="rpt-chart-header">
                <div>
                  <div className="rpt-chart-title">✅ Teacher Task Completion</div>
                  <div className="rpt-chart-sub">Per teacher — current term</div>
                </div>
                <span className="rpt-chart-badge" style={{background:'#ede9fe',color:'#7c3aed'}}>4 teachers</span>
              </div>
              <svg viewBox="0 0 400 120" className="rpt-svg">
                <defs>
                  <linearGradient id="lg2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.9"/>
                    <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.7"/>
                  </linearGradient>
                </defs>
                {[['Mr. Ali',87],['Ms. Sara',100],['Mr. Omar',55],['Ms. Fatima',95]].map(([name,val],i)=>{
                  const bh = (val/100)*90
                  const x = i*100+20
                  return (
                    <g key={name}>
                      <rect x={x} y={100-bh} width="60" height={bh} rx="6" fill="url(#lg2)"/>
                      <text x={x+30} y="115" textAnchor="middle" fontSize="9" fill="#94a3b8">{name.split(' ')[1]}</text>
                      <text x={x+30} y={95-bh} textAnchor="middle" fontSize="10" fontWeight="700" fill="#7c3aed">{val}%</text>
                    </g>
                  )
                })}
              </svg>
            </div>
          </div>

          <div className="rpt-charts-row">

            {/* Donut — Attendance Breakdown */}
            <div className="rpt-chart-card">
              <div className="rpt-chart-header">
                <div>
                  <div className="rpt-chart-title">📋 Attendance Breakdown</div>
                  <div className="rpt-chart-sub">Students · Teachers · Assistants</div>
                </div>
              </div>
              <div className="rpt-donuts-row">
                {[
                  { label:'Students',   val:94, color:'#16a34a' },
                  { label:'Teachers',   val:95, color:'#0891b2' },
                  { label:'Assistants', val:97, color:'#7c3aed' },
                ].map(d=>{
                  const r=38, circ=2*Math.PI*r, dash=(d.val/100)*circ
                  return (
                    <div key={d.label} className="rpt-donut-item">
                      <svg width="96" height="96" viewBox="0 0 96 96">
                        <circle cx="48" cy="48" r={r} fill="none" stroke="#e2e8f0" strokeWidth="9"/>
                        <circle cx="48" cy="48" r={r} fill="none" stroke={d.color} strokeWidth="9"
                          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
                          transform="rotate(-90 48 48)"/>
                        <text x="48" y="53" textAnchor="middle" fontSize="14" fontWeight="800" fill={d.color}>{d.val}%</text>
                      </svg>
                      <div className="rpt-donut-label">{d.label}</div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Horizontal Bar — Grade Distribution */}
            <div className="rpt-chart-card">
              <div className="rpt-chart-header">
                <div>
                  <div className="rpt-chart-title">🏆 Grade Distribution</div>
                  <div className="rpt-chart-sub">Students by grade level</div>
                </div>
              </div>
              <div className="rpt-hbar-list">
                {[
                  { label:'Grade 7', count:57,  total:248, color:'#f59e0b' },
                  { label:'Grade 8', count:83,  total:248, color:'#0891b2' },
                  { label:'Grade 9', count:72,  total:248, color:'#7c3aed' },
                  { label:'Grade 10',count:36,  total:248, color:'#16a34a' },
                ].map(b=>(
                  <div key={b.label} className="rpt-hbar-row">
                    <span className="rpt-hbar-label">{b.label}</span>
                    <div className="rpt-hbar-track">
                      <div className="rpt-hbar-fill" style={{width:`${(b.count/b.total)*100}%`,background:b.color}}/>
                    </div>
                    <span className="rpt-hbar-val">{b.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )

      default: return null
    }
  }

  return (
    <div className="dashboard-layout">
      <Sidebar role="manager" items={sidebarItems} active={active} onSelect={setActive} />
      <main className="dashboard-main">
        {renderContent()}
        {selectedStudent   && <StudentModal   student={selectedStudent}     onClose={()=>setSelectedStudent(null)} />}
        {selectedTeacher   && <TeacherModal   teacher={selectedTeacher}     onClose={()=>setSelectedTeacher(null)} />}
        {selectedAssistant && <AssistantModal assistant={selectedAssistant} onClose={()=>setSelectedAssistant(null)} />}
        {attachTarget && <AttachModal target={attachTarget} onClose={()=>setAttachTarget(null)} onSend={handleSendFile} />}
        {profileTeacher && <TeacherProfile teacher={profileTeacher} role="manager" onClose={()=>setProfileTeacher(null)} />}
      </main>
    </div>
  )
}
