import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Sidebar from '../../components/Sidebar'
import { useFileStore } from '../../context/FileStore'
import TeacherProfile from '../../components/TeacherProfile'
import { useLang } from '../../context/LangContext'
import './style.css'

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
            <div className="af-sent-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="52" height="52">
                <circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/>
              </svg>
            </div>
            <div className="af-sent-title">File Sent!</div>
            <div className="af-sent-sub">Pending acceptance by {target.name}</div>
          </div>
        ) : (
          <>
            <div className="af-modal-header">
              <div className="af-modal-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
                </svg>
              </div>
              <div>
                <div className="af-modal-title">Attach File</div>
                <div className="af-modal-sub">Sending to <strong>{target.name}</strong> · {target.role || target.subject}</div>
              </div>
              <button className="af-close" onClick={onClose}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div className="af-modal-body">
              {/* File Upload */}
              <div className="af-field">
                <label>Select File</label>
                <div
                  className={`af-dropzone ${file ? 'has-file' : ''}`}
                  onClick={() => fileRef.current.click()}
                >
                  {file ? (
                    <div className="af-file-info">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="28" height="28" style={{color:'#7c3aed',flexShrink:0}}>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                      </svg>
                      <div>
                        <div className="af-file-name">{file.name}</div>
                        <div className="af-file-size">{(file.size / 1024).toFixed(1)} KB</div>
                      </div>
                      <button className="af-file-remove" onClick={e => { e.stopPropagation(); setFile(null) }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="12" height="12"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                      </button>
                    </div>
                  ) : (
                    <div className="af-dropzone-empty">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="36" height="36" style={{color:'#a78bfa'}}>
                        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                      </svg>
                      <span>Click to browse or drop file here</span>
                      <span className="af-dropzone-hint">PDF, DOCX, XLSX, PNG, JPG</span>
                    </div>
                  )}
                </div>
                <input ref={fileRef} type="file" style={{display:'none'}} onChange={e => setFile(e.target.files[0])} />
              </div>

              <div className="af-field">
                <label>Message (optional)</label>
                <textarea
                  placeholder="Add a note for the receiver..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="af-field">
                <label>Permission</label>
                <div className="af-perm-row">
                  <button className={`af-perm-btn ${permission === 'view' ? 'active' : ''}`} onClick={() => setPermission('view')}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    View Only
                  </button>
                  <button className={`af-perm-btn ${permission === 'download' ? 'active' : ''}`} onClick={() => setPermission('download')}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    Download Allowed
                  </button>
                </div>
              </div>

              <div className="af-modal-actions">
                <button className="af-cancel" onClick={onClose}>Cancel</button>
                <button className="af-send" onClick={handleSend} disabled={!file}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="15" height="15"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                  Send File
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
      <div className="af-pending-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        Pending File Requests
      </div>
      {files.map(f => (
        <div key={f.id} className={`af-pending-item ${f.status}`}>
          <div className="af-pending-left">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24" style={{color:'#7c3aed',flexShrink:0}}>
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
            </svg>
            <div>
              <div className="af-pending-name">{f.file.name}</div>
              <div className="af-pending-meta">
                To: <strong>{f.target.name}</strong> · {f.permission === 'view' ? 'View Only' : 'Download'} ·
                <span className={`af-status-chip af-status-${f.status}`}> {f.status === 'pending' ? 'Pending' : f.status === 'accepted' ? 'Accepted' : 'Rejected'}</span>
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
        <button className="modal-close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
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
              <span>{student.email}</span>
              <span>{student.phone}</span>
              <span>Age {student.age} · {student.gender}</span>
            </div>
          </div>
        </div>
        <div className="modal-stats-row">
          <div className="modal-stat-box" style={{'--mc':'#0891b2'}}><div className="modal-stat-val">{student.avg}</div><div className="modal-stat-lbl">Avg Score</div></div>
          <div className="modal-stat-box" style={{'--mc':'#d97706'}}><div className="modal-stat-val">#{student.rank}</div><div className="modal-stat-lbl">Class Rank</div></div>
          <div className="modal-stat-box" style={{'--mc':'#16a34a'}}><div className="modal-stat-val">{student.attendance}</div><div className="modal-stat-lbl">Attendance</div></div>
        </div>
        <div className="modal-section">
          <div className="modal-section-title">Subject Grades</div>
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
          <div className="modal-section-title">Performance History</div>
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
        <button className="modal-close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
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
              <span>{teacher.email}</span>
              <span>{teacher.phone}</span>
              <span>Age {teacher.age} · {teacher.gender} · {teacher.experience}</span>
              <span>{teacher.department}</span>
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
          <div className="modal-section-title">Assigned Classes</div>
          <div className="teacher-classes">{teacher.classes.map(c=><span key={c} className="teacher-class-chip">{c}</span>)}</div>
        </div>
        <div className="modal-section">
          <div className="modal-section-title">Subject Performance</div>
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
          <div className="modal-section-title">Term History</div>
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
        <button className="modal-close" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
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
              <span>{assistant.email}</span>
              <span>{assistant.phone}</span>
              <span>Age {assistant.age} · {assistant.gender} · {assistant.experience}</span>
              <span>{assistant.department}</span>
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
          <div className="modal-section-title">Responsibilities</div>
          <div className="teacher-classes">{assistant.responsibilities.map(r=><span key={r} className="asst-duty-chip">{r}</span>)}</div>
        </div>
        <div className="modal-section">
          <div className="modal-section-title">Term History</div>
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

function PaymentStatusPanel() {
  const [studentsData, setStudentsData] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'
  const FALLBACK_STUDENTS = useMemo(() => ([
    { _id: 'S001', name: 'Ali Hassan', studentId: 'S001', isPaid: true, paymentDate: '2026-01-09' },
    { _id: 'S002', name: 'Sara Ahmed', studentId: 'S002', isPaid: false, paymentDate: null },
    { _id: 'S003', name: 'Omar Khalid', studentId: 'S003', isPaid: true, paymentDate: '2026-01-11' },
    { _id: 'S004', name: 'Fatima Noor', studentId: 'S004', isPaid: false, paymentDate: null },
    { _id: 'S005', name: 'Yusuf Ibrahim', studentId: 'S005', isPaid: true, paymentDate: '2026-01-14' },
    { _id: 'S006', name: 'Amina Tesfaye', studentId: 'S006', isPaid: true, paymentDate: '2026-01-07' },
    { _id: 'S007', name: 'Bilal Mohammed', studentId: 'S007', isPaid: false, paymentDate: null },
    { _id: 'S008', name: 'Hana Bekele', studentId: 'S008', isPaid: true, paymentDate: '2026-01-13' },
    { _id: 'S009', name: 'Dawit Alemu', studentId: 'S009', isPaid: false, paymentDate: null },
    { _id: 'S010', name: 'Meron Abate', studentId: 'S010', isPaid: true, paymentDate: '2026-01-18' },
    { _id: 'S011', name: 'Nati Solomon', studentId: 'S011', isPaid: false, paymentDate: null },
    { _id: 'S012', name: 'Ruth Daniel', studentId: 'S012', isPaid: true, paymentDate: '2026-01-20' },
  ]), [])

  const loadPaymentData = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const response = await fetch(`${API_BASE}/api/students/payment-status`)
      if (!response.ok) {
        throw new Error('Failed to load payment status data')
      }
      const data = await response.json()
      setStudentsData(Array.isArray(data) ? data : [])
    } catch (err) {
      setStudentsData(FALLBACK_STUDENTS)
      setError('Server offline: showing local sample data')
    } finally {
      setLoading(false)
    }
  }, [API_BASE, FALLBACK_STUDENTS])

  useEffect(() => {
    loadPaymentData()
  }, [])

  const filteredStudents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return studentsData.filter(student => {
      const matchesSearch =
        student.name?.toLowerCase().includes(query) ||
        student.studentId?.toLowerCase().includes(query)

      const matchesFilter =
        statusFilter === 'all' ||
        (statusFilter === 'paid' && student.isPaid) ||
        (statusFilter === 'notPaid' && !student.isPaid)

      return matchesSearch && matchesFilter
    })
  }, [studentsData, searchTerm, statusFilter])

  const formatDate = (dateValue) => {
    if (!dateValue) return '-'
    const date = new Date(dateValue)
    if (Number.isNaN(date.getTime())) return '-'
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  const getAvatar = (studentId) => {
    const digits = Number(String(studentId || '').replace(/\D/g, '')) || 1
    return `https://i.pravatar.cc/80?img=${(digits % 70) + 1}`
  }

  const updatePaymentStatus = async (student) => {
    const nextPaid = !student.isPaid
    const localUpdatedStudent = {
      ...student,
      isPaid: nextPaid,
      paymentDate: nextPaid ? new Date().toISOString() : null,
    }

    try {
      setUpdatingId(student._id)
      const payload = {
        isPaid: nextPaid,
        paymentDate: nextPaid ? new Date().toISOString() : null,
      }

      const response = await fetch(`${API_BASE}/api/students/${student._id}/payment-status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error('Failed to update payment status')
      }

      const updatedStudent = await response.json()
      setStudentsData(prev =>
        prev.map(item => item._id === updatedStudent._id ? updatedStudent : item)
      )
    } catch (err) {
      setStudentsData(prev =>
        prev.map(item => item._id === student._id ? localUpdatedStudent : item)
      )
      setError('Saved locally (server offline)')
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="pay-card">
      <div className="pay-head">
        <h3 className="pay-title">Payment Status</h3>
        <button
          className="pay-refresh-btn"
          onClick={loadPaymentData}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </div>

      <div className="pay-controls">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name or student ID..."
          className="pay-search"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="pay-filter"
        >
          <option value="all">All</option>
          <option value="paid">Paid</option>
          <option value="notPaid">Not Paid</option>
        </select>
      </div>

      {error && (
        <div className="pay-error">
          {error}
        </div>
      )}

      <div className="pay-table-wrap">
        <table className="pay-table">
          <thead>
            <tr>
              <th className="px-4 py-3">Student Name</th>
              <th className="px-4 py-3">Student ID</th>
              <th className="px-4 py-3">Payment Status</th>
              <th className="px-4 py-3">Payment Date</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan={5} className="pay-empty">
                  {loading ? 'Loading payment records...' : 'No students found'}
                </td>
              </tr>
            ) : filteredStudents.map(student => (
              <tr key={student._id}>
                <td className="pay-student-cell">
                  <img
                    src={getAvatar(student.studentId)}
                    alt={student.name}
                    className="pay-avatar"
                  />
                  <div>
                    <div className="pay-student-name">{student.name}</div>
                    <div className="pay-student-id">{student.studentId}</div>
                  </div>
                </td>
                <td className="pay-student-code">{student.studentId}</td>
                <td className="px-4 py-3">
                  <span className={`pay-status-chip ${
                    student.isPaid
                      ? 'pay-paid'
                      : 'pay-not-paid'
                  }`}>
                    {student.isPaid ? 'Paid' : 'Not Paid'}
                  </span>
                </td>
                <td className="pay-date">{formatDate(student.paymentDate)}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    className="pay-action-btn"
                    onClick={() => updatePaymentStatus(student)}
                    disabled={updatingId === student._id}
                  >
                    {updatingId === student._id
                      ? 'Updating...'
                      : student.isPaid ? 'Mark Not Paid' : 'Mark Paid'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pay-mobile-list">
        {filteredStudents.length === 0 ? (
          <div className="pay-empty">
            {loading ? 'Loading payment records...' : 'No students found'}
          </div>
        ) : filteredStudents.map(student => (
          <div key={student._id} className="pay-mobile-item">
            <div className="pay-mobile-top">
              <div className="pay-mobile-student">
                <img
                  src={getAvatar(student.studentId)}
                  alt={student.name}
                  className="pay-avatar"
                />
                <div>
                  <div className="pay-mobile-name">{student.name}</div>
                  <div className="pay-mobile-id">{student.studentId}</div>
                </div>
              </div>
              <span className={`pay-status-chip ${student.isPaid ? 'pay-paid' : 'pay-not-paid'}`}>
                {student.isPaid ? 'Paid' : 'Not Paid'}
              </span>
            </div>
            <div className="pay-mobile-date">Payment Date: {formatDate(student.paymentDate)}</div>
            <button
              className="pay-action-btn pay-mobile-btn"
              onClick={() => updatePaymentStatus(student)}
              disabled={updatingId === student._id}
            >
              {updatingId === student._id
                ? 'Updating...'
                : student.isPaid ? 'Mark Not Paid' : 'Mark Paid'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ManagerDashboard() {
  const [active, setActive] = useState('overview')
  const [mobileOpen, setMobileOpen] = useState(false)
  const { t } = useLang()

  const sidebarItems = [
    { id: 'overview',   icon: '⊞', label: t('overview') },
    { id: 'students',   icon: '◎', label: t('students') },
    { id: 'teachers',   icon: '◈', label: t('teachers') },
    { id: 'assistants', icon: '◇', label: t('assistants') },
    { id: 'tasks',      icon: '◆', label: t('assignTasks') },
    { id: 'results',    icon: '▤', label: t('studentResultsLabel') },
    { id: 'payment-status', icon: '💳', label: 'Payment Status' },
    { id: 'reports',    icon: '▦', label: t('reports') },
  ]
  const [resTerm, setResTerm] = useState('sem1')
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
            <div className="ov-hero-orbs">
              <div className="ov-orb ov-orb-1" />
              <div className="ov-orb ov-orb-2" />
              <div className="ov-orb ov-orb-3" />
            </div>
            <div className="ov-hero-content">
              <div className="ov-hero-left">
                <div className="ov-hero-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                  Manager Portal
                </div>
                <h1 className="ov-hero-title">Manager Dashboard</h1>
                <p className="ov-hero-sub">Manage students, staff and academic data</p>
                <div className="ov-hero-date">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13">
                    <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}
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
              {
                sc:'#0891b2', g1:'#0891b2', g2:'#06b6d4', label:'Total Students', value:'248', trend:'+12 this term',
                pts:[200,215,220,230,240,248],
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              },
              {
                sc:'#7c3aed', g1:'#7c3aed', g2:'#a78bfa', label:'Teachers', value:'18', trend:null,
                pts:[14,15,16,16,17,18],
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a8.38 8.38 0 0 1 13 0"/><path d="M17 11l3-1.5v5"/><line x1="17" y1="14.5" x2="20" y2="14.5"/></svg>
              },
              {
                sc:'#0d9488', g1:'#0d9488', g2:'#2dd4bf', label:'Assistants', value:'6', trend:null,
                pts:[4,4,5,5,6,6],
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/></svg>
              },
              {
                sc:'#d97706', g1:'#d97706', g2:'#fbbf24', label:'Avg Performance', value:'83%', trend:'+2%',
                pts:[72,75,78,80,83,87],
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              },
            ].map(s => {
              const max = Math.max(...s.pts), min = Math.min(...s.pts)
              return (
                <div key={s.label} className="ov-stat-card" style={{'--sc':s.sc,'--g1':s.g1,'--g2':s.g2}}>
                  <div className="ov-stat-glow" />
                  <div className="ov-stat-top">
                    <div className="ov-stat-icon-box" style={{background:`linear-gradient(135deg,${s.g1},${s.g2})`}}>{s.icon}</div>
                    <div className="ov-stat-info">
                      <div className="ov-stat-value">{s.value}</div>
                      <div className="ov-stat-label">{s.label}</div>
                      {s.trend && <div className="ov-stat-trend">↑ {s.trend}</div>}
                    </div>
                  </div>
                  <div className="ov-stat-footer">
                    <div className="ov-seg-track">
                      {s.pts.map((v,i) => {
                        const pct = Math.round(((v-min)/(max-min||1))*100)
                        return (
                          <div key={i} className="ov-seg-bar" style={{
                            '--sh': s.sc,
                            height: `${14 + pct * 0.22}px`,
                            background: i === s.pts.length-1
                              ? `linear-gradient(180deg,${s.g2},${s.g1})`
                              : `linear-gradient(180deg,${s.sc}55,${s.sc}22)`,
                            animationDelay: `${i * 0.07}s`
                          }}/>
                        )
                      })}
                    </div>
                    <div className="ov-stat-change" style={{color: s.sc}}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="11" height="11"><polyline points="18 15 12 9 6 15"/></svg>
                      {Math.round(((s.pts[s.pts.length-1]-s.pts[0])/s.pts[0])*100)}%
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Action Cards */}
          <div className="ov-section-label">Quick Actions</div>
          <div className="ov-actions-grid">
            {[
              { svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>, title:'Manage Students',      desc:'Add, edit, view student records',       ac:'#0891b2', bg:'#e0f2fe' },
              { svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a8.38 8.38 0 0 1 13 0"/><path d="M17 11l3-1.5v5"/><line x1="17" y1="14.5" x2="20" y2="14.5"/></svg>, title:'Manage Teachers',      desc:'Teacher profiles and assignments',       ac:'#7c3aed', bg:'#ede9fe' },
              { svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/></svg>, title:'Manage Assistants',    desc:'Assistant roles and monitoring',         ac:'#0d9488', bg:'#ccfbf1' },
              { svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>, title:'Assign Tasks',         desc:'Delegate tasks to staff members',        ac:'#d97706', bg:'#fef3c7' },
              { svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>, title:'Approve Academic Data',desc:'Review and approve submitted data',      ac:'#16a34a', bg:'#dcfce7' },
              { svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>, title:'View All Reports',     desc:'Student & teacher performance',          ac:'#64748b', bg:'#f1f5f9', locked:true },
            ].map(c => (
              <div key={c.title} className={`ov-action-card${c.locked?' ov-locked':''}`} style={{'--ac':c.ac,'--abg':c.bg}} onClick={!c.locked ? () => setActive(
                c.title.includes('Student') ? 'students' :
                c.title.includes('Teacher') ? 'teachers' :
                c.title.includes('Assistant') ? 'assistants' :
                c.title.includes('Task') ? 'tasks' :
                c.title.includes('Report') ? 'reports' : active
              ) : undefined}>
                <div className="ov-action-icon-wrap" style={{color:c.ac}}>{c.svg}</div>
                <div className="ov-action-body">
                  <div className="ov-action-title">{c.title}</div>
                  <div className="ov-action-desc">{c.desc}</div>
                </div>
                {c.locked
                  ? <span className="ov-lock-chip">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="10" height="10"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                      Read-Only
                    </span>
                  : <svg className="ov-action-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><polyline points="9 18 15 12 9 6"/></svg>
                }
              </div>
            ))}
          </div>
        </div>
      )

      case 'students': return (
        <div className="dash-content page-enter">
          <div className="mgr-list-header">
            <h2 className="mgr-section-title">Student Management</h2>
            <div className="mgr-search-wrap">
              <svg className="mgr-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input
                className="mgr-search-input"
                type="text"
                placeholder="Search by name, ID or grade..."
                value={studentSearch}
                onChange={e => setStudentSearch(e.target.value)}
              />
              {studentSearch && (
                <button className="mgr-search-clear" onClick={() => setStudentSearch('')}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="11" height="11"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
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
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="40" height="40" style={{color:'#94a3b8',display:'block',margin:'0 auto 12px'}}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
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
            <h2 className="mgr-section-title">Teacher Management</h2>
            <div className="af-role-filter">
              {['all','teachers','assistants'].map(r => (
                <button key={r} className={`af-filter-btn ${roleFilter===r?'active':''}`} onClick={() => setRoleFilter(r)}>
                  {r === 'all' ? 'All' : r === 'teachers' ? 'Teachers' : 'Assistants'}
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
                  <button className="mgr-item-btn tp-profile-btn" onClick={()=>setProfileTeacher(t)}>Profile</button>
                  <button className="mgr-item-btn" onClick={()=>setSelectedTeacher(t)}>Manage</button>
                  <button className="af-attach-btn" onClick={()=>setAttachTarget(t)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                    Attach
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )

      case 'assistants': return (
        <div className="dash-content page-enter">
          <div className="mgr-list-header">
            <h2 className="mgr-section-title">Assistant Management</h2>
            <div className="af-role-filter">
              {['all','teachers','assistants'].map(r => (
                <button key={r} className={`af-filter-btn ${roleFilter===r?'active':''}`} onClick={() => setRoleFilter(r)}>
                  {r === 'all' ? 'All' : r === 'teachers' ? 'Teachers' : 'Assistants'}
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
                  <button className="af-attach-btn" onClick={()=>setAttachTarget(a)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="13" height="13"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                    Attach
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )

      case 'tasks': return (
        <div className="dash-content page-enter">
          <h2 className="mgr-section-title">Assign Tasks</h2>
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
          <h2 className="mgr-section-title">{t('reportsTitle')}</h2>
          <div className="mgr-readonly-notice">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            {t('reportsReadOnly')}
          </div>

          {(() => {
            const percentNumber = (val) => Number(String(val).replace('%', '').trim()) || 0

            const studentAvgScore = Math.round(
              students.reduce((sum, s) => sum + percentNumber(s.avg), 0) / (students.length || 1)
            )
            const teacherTaskAvg = Math.round(
              teachers.reduce((sum, teacher) => sum + percentNumber(teacher.tasksCompleted), 0) / (teachers.length || 1)
            )

            const allPeople = [...students, ...teachers, ...assistants]
            const attendanceAvg = Math.round(
              allPeople.reduce((sum, person) => sum + percentNumber(person.attendance), 0) / (allPeople.length || 1)
            )

            const gradePerformance = students.reduce((acc, student) => {
              const key = student.grade
              if (!acc[key]) acc[key] = { total: 0, count: 0 }
              acc[key].total += percentNumber(student.avg)
              acc[key].count += 1
              return acc
            }, {})

            const topGrade = Object.entries(gradePerformance)
              .map(([grade, data]) => ({ grade, avg: data.total / data.count }))
              .sort((a, b) => b.avg - a.avg)[0]?.grade || 'N/A'

            return (
              <div className="rpt-summary-row">
                {[
                  { svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>, label: t('studentPerf'),    value:`${studentAvgScore}/100`, trend:'Strong',    color:'#0891b2' },
                  { svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a8.38 8.38 0 0 1 13 0"/><path d="M17 11l3-1.5v5"/><line x1="17" y1="14.5" x2="20" y2="14.5"/></svg>, label: t('teacherTaskRate'), value:`${teacherTaskAvg}/100`, trend:'On Track', color:'#7c3aed' },
                  { svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>, label: t('attendanceRate'),  value:`${attendanceAvg}/100`, trend:'Healthy', color:'#16a34a' },
                  { svg: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>, label: t('topClass'),        value: topGrade,               trend:'Top',     color:'#d97706' },
                ].map(s=>(
                  <div key={s.label} className="rpt-summary-card" style={{'--rc':s.color}}>
                    <div className="rpt-summary-icon" style={{color:s.color}}>{s.svg}</div>
                    <div className="rpt-summary-value">{s.value}</div>
                    <div className="rpt-summary-label">{s.label}</div>
                    {s.trend && <div className="rpt-summary-trend">↑ {s.trend}</div>}
                  </div>
                ))}
              </div>
            )
          })()}

          {/* Charts Row */}
          <div className="rpt-charts-row">
            <div className="rpt-chart-card">
              <div className="rpt-chart-header">
                <div>
                  <div className="rpt-chart-title">{t('studentPerfTrend')}</div>
                  <div className="rpt-chart-sub">{t('monthlyAvg')}</div>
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
                {[[t('jan'),72],[t('feb'),75],[t('mar'),78],[t('apr'),80],[t('may'),83],[t('jun'),87]].map(([m,v],i)=>(
                  <text key={m} x={i*80+4} y="115" fontSize="10" fill="#94a3b8">{m} {v}%</text>
                ))}
              </svg>
            </div>

            <div className="rpt-chart-card">
              <div className="rpt-chart-header">
                <div>
                  <div className="rpt-chart-title">{t('teacherTaskCompletion')}</div>
                  <div className="rpt-chart-sub">{t('perTeacher')}</div>
                </div>
                <span className="rpt-chart-badge" style={{background:'#ede9fe',color:'#7c3aed'}}>{t('teachers4')}</span>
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
            <div className="rpt-chart-card">
              <div className="rpt-chart-header">
                <div>
                  <div className="rpt-chart-title">{t('attendanceBreakdown')}</div>
                  <div className="rpt-chart-sub">{t('studTeachAsst')}</div>
                </div>
              </div>
              <div className="rpt-donuts-row">
                {[
                  { labelKey:'students',   val:94, color:'#16a34a' },
                  { labelKey:'teachers',   val:95, color:'#0891b2' },
                  { labelKey:'assistants', val:97, color:'#7c3aed' },
                ].map(d=>{
                  const r=38, circ=2*Math.PI*r, dash=(d.val/100)*circ
                  return (
                    <div key={d.labelKey} className="rpt-donut-item">
                      <svg width="96" height="96" viewBox="0 0 96 96">
                        <circle cx="48" cy="48" r={r} fill="none" stroke="#e2e8f0" strokeWidth="9"/>
                        <circle cx="48" cy="48" r={r} fill="none" stroke={d.color} strokeWidth="9"
                          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
                          transform="rotate(-90 48 48)"/>
                        <text x="48" y="53" textAnchor="middle" fontSize="14" fontWeight="800" fill={d.color}>{d.val}%</text>
                      </svg>
                      <div className="rpt-donut-label">{t(d.labelKey)}</div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rpt-chart-card">
              <div className="rpt-chart-header">
                <div>
                  <div className="rpt-chart-title">{t('gradeDistribution')}</div>
                  <div className="rpt-chart-sub">{t('studentsByGrade')}</div>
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

      case 'payment-status': return (
        <div className="dash-content page-enter">
          <h2 className="mgr-section-title">Payment Status</h2>
          <PaymentStatusPanel />
        </div>
      )

      case 'results': {
        const semesterData = {
          sem1: [
            { id:'S001', name:'Ali Hassan',    grade:'Grade 8', img:'https://i.pravatar.cc/80?img=12', subjects:[{n:'Math',s:88},{n:'Science',s:82},{n:'English',s:85},{n:'Arabic',s:90},{n:'History',s:78}] },
            { id:'S002', name:'Sara Ahmed',    grade:'Grade 8', img:'https://i.pravatar.cc/80?img=45', subjects:[{n:'Math',s:76},{n:'Science',s:80},{n:'English',s:84},{n:'Arabic',s:78},{n:'History',s:79}] },
            { id:'S003', name:'Omar Khalid',   grade:'Grade 9', img:'https://i.pravatar.cc/80?img=33', subjects:[{n:'Math',s:72},{n:'Science',s:77},{n:'English',s:80},{n:'Arabic',s:75},{n:'History',s:74}] },
            { id:'S004', name:'Fatima Noor',   grade:'Grade 9', img:'https://i.pravatar.cc/80?img=47', subjects:[{n:'Math',s:93},{n:'Science',s:90},{n:'English',s:87},{n:'Arabic',s:92},{n:'History',s:85}] },
            { id:'S005', name:'Yusuf Ibrahim', grade:'Grade 7', img:'https://i.pravatar.cc/80?img=68', subjects:[{n:'Math',s:68},{n:'Science',s:72},{n:'English',s:75},{n:'Arabic',s:70},{n:'History',s:71}] },
          ],
          sem2: [
            { id:'S001', name:'Ali Hassan',    grade:'Grade 8', img:'https://i.pravatar.cc/80?img=12', subjects:[{n:'Math',s:90},{n:'Science',s:85},{n:'English',s:88},{n:'Arabic',s:92},{n:'History',s:80}] },
            { id:'S002', name:'Sara Ahmed',    grade:'Grade 8', img:'https://i.pravatar.cc/80?img=45', subjects:[{n:'Math',s:78},{n:'Science',s:84},{n:'English',s:88},{n:'Arabic',s:80},{n:'History',s:82}] },
            { id:'S003', name:'Omar Khalid',   grade:'Grade 9', img:'https://i.pravatar.cc/80?img=33', subjects:[{n:'Math',s:75},{n:'Science',s:80},{n:'English',s:82},{n:'Arabic',s:78},{n:'History',s:79}] },
            { id:'S004', name:'Fatima Noor',   grade:'Grade 9', img:'https://i.pravatar.cc/80?img=47', subjects:[{n:'Math',s:95},{n:'Science',s:92},{n:'English',s:89},{n:'Arabic',s:94},{n:'History',s:88}] },
            { id:'S005', name:'Yusuf Ibrahim', grade:'Grade 7', img:'https://i.pravatar.cc/80?img=68', subjects:[{n:'Math',s:70},{n:'Science',s:75},{n:'English',s:78},{n:'Arabic',s:72},{n:'History',s:74}] },
          ],
        }
        const avg = (subjects) => Math.round(subjects.reduce((a,s)=>a+s.s,0)/subjects.length)
        const gradeColor = (a) => a>=85?'#16a34a':a>=70?'#0891b2':a>=60?'#d97706':'#dc2626'

        const sem1 = semesterData.sem1
        const sem2 = semesterData.sem2
        const final = sem1.map((s,i) => ({
          ...s,
          subjects: s.subjects.map((sub,j) => ({
            n: sub.n,
            s1: sub.s,
            s2: sem2[i].subjects[j].s,
            final: Math.round((sub.s + sem2[i].subjects[j].s) / 2)
          }))
        }))

        const tabs = [
          { key:'sem1', label:'Semester One' },
          { key:'sem2', label:'Semester Two' },
          { key:'final', label:'Final Year Result' },
        ]

        const currentData = resTerm === 'sem1' ? sem1 : resTerm === 'sem2' ? sem2 : final

        // Compute total out of 100 for each student: sum of scores / (num subjects * 100) * 100
        const getTotal = (student) => {
          const subjects = student.subjects
          const sum = resTerm === 'final'
            ? subjects.reduce((a,s) => a + s.final, 0)
            : subjects.reduce((a,s) => a + s.s, 0)
          return Math.round((sum / (subjects.length * 100)) * 100)
        }

        // Rank students by total (highest = #1)
        const ranked = [...currentData]
          .map(s => ({ ...s, total: getTotal(s) }))
          .sort((a,b) => b.total - a.total)
          .map((s, i) => ({ ...s, rank: i + 1 }))
          .sort((a,b) => a.id.localeCompare(b.id)) // restore original order for display

        return (
          <div className="dash-content page-enter">
            <div className="mgr-list-header">
              <h2 className="mgr-section-title">Student Results</h2>
            </div>

            {/* Term tabs */}
            <div className="res-tabs">
              {tabs.map(t => (
                <button
                  key={t.key}
                  className={`res-tab ${resTerm === t.key ? 'res-tab-active' : ''}`}
                  onClick={() => setResTerm(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Results table */}
            <div className="res-table-outer">
            <div className="res-table-wrap">
              <div className="res-table-head">
                <div className="res-col-name">Student</div>
                <div className="res-col-grade">Grade</div>
                {(resTerm === 'final' ? final[0] : sem1[0]).subjects.map(s => (
                  <div key={s.n} className="res-col-subj">{s.n}</div>
                ))}
                <div className="res-col-avg">Total /100</div>
                <div className="res-col-grade2">Rank</div>
              </div>

              {ranked.map(student => {
                const subjects = student.subjects
                const gc = gradeColor(student.total)
                return (
                  <div key={student.id} className="res-table-row">
                    {/* Student info */}
                    <div className="res-col-name">
                      <img src={student.img} alt={student.name} className="res-student-img" />
                      <div>
                        <div className="res-student-name">{student.name}</div>
                        <div className="res-student-id">{student.id}</div>
                      </div>
                    </div>
                    <div className="res-col-grade">{student.grade}</div>

                    {/* Subjects as horizontal pills */}
                    <div className="res-subjects-wrap">
                    {subjects.map(s => {
                      const score = resTerm === 'final' ? s.final : s.s
                      const sc = gradeColor(score)
                      return (
                        <div key={s.n} className="res-col-subj">
                          <span className="res-subj-label-mob">{s.n}</span>
                          <span className="res-score" style={{color:sc}}>{score}</span>
                          {resTerm === 'final' && (
                            <div className="res-final-detail">
                              <span>{s.s1}</span>
                              <span className="res-sep">/</span>
                              <span>{s.s2}</span>
                            </div>
                          )}
                        </div>
                      )
                    })}
                    </div>

                    {/* Total + Rank */}
                    <div className="res-col-avg">
                      <span className="res-avg-val" style={{color:gc}}>{student.total}/100</span>
                      {/* Rank shown here on mobile (grade2 col hidden) */}
                      <span className="res-rank-badge res-rank-mob" style={{
                        background: student.rank===1?'#fef3c7':student.rank===2?'#f1f5f9':student.rank===3?'#fce7f3':'var(--bg)',
                        color: student.rank===1?'#92400e':student.rank===2?'#475569':student.rank===3?'#9d174d':'var(--text-muted)',
                        border: `1.5px solid ${student.rank===1?'#fcd34d':student.rank===2?'#cbd5e1':student.rank===3?'#f9a8d4':'var(--border)'}`,
                      }}>#{student.rank}</span>
                    </div>
                    <div className="res-col-grade2">
                      <span className="res-rank-badge" style={{
                        background: student.rank===1?'#fef3c7':student.rank===2?'#f1f5f9':student.rank===3?'#fce7f3':'var(--bg)',
                        color: student.rank===1?'#92400e':student.rank===2?'#475569':student.rank===3?'#9d174d':'var(--text-muted)',
                        border: `1.5px solid ${student.rank===1?'#fcd34d':student.rank===2?'#cbd5e1':student.rank===3?'#f9a8d4':'var(--border)'}`,
                      }}>
                        #{student.rank}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
            </div>

            {resTerm === 'final' && (
              <div className="res-final-note">
                S1 / S2 shown below each score &middot; Total = sum of all subjects &divide; (subjects &times; 100) &times; 100
              </div>
            )}
          </div>
        )
      }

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
