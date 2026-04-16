import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './style.css'

const mockStudents = {
  'S001': {
    name: 'Ali Hassan', grade: 'Grade 8', rank: 2, total: 32,
    subjects: [
      { name: 'Mathematics', score: 87, grade: 'A' },
      { name: 'Science',     score: 91, grade: 'A+' },
      { name: 'English',     score: 78, grade: 'B+' },
      { name: 'History',     score: 82, grade: 'A-' },
    ],
    attendance: '94%',
    history: [
      { term: 'Term 1 2025', avg: '79%', rank: 4 },
      { term: 'Term 2 2025', avg: '83%', rank: 3 },
      { term: 'Term 1 2026', avg: '87%', rank: 2 },
    ]
  },
  'S002': {
    name: 'Sara Ahmed', grade: 'Grade 8', rank: 1, total: 32,
    subjects: [
      { name: 'Mathematics', score: 95, grade: 'A+' },
      { name: 'Science',     score: 88, grade: 'A' },
      { name: 'English',     score: 92, grade: 'A+' },
      { name: 'History',     score: 85, grade: 'A' },
    ],
    attendance: '98%',
    history: [
      { term: 'Term 1 2025', avg: '85%', rank: 2 },
      { term: 'Term 2 2025', avg: '89%', rank: 1 },
      { term: 'Term 1 2026', avg: '90%', rank: 1 },
    ]
  }
}

export default function ParentPortal() {
  const navigate = useNavigate()
  const [studentId, setStudentId] = useState('')
  const [student, setStudent] = useState(null)
  const [error, setError] = useState('')

  const handleSearch = () => {
    const found = mockStudents[studentId.toUpperCase()]
    if (found) {
      setStudent(found)
      setError('')
    } else {
      setStudent(null)
      setError('Student ID not found. Try S001 or S002.')
    }
  }

  return (
    <div className="parent-page page-enter">
      <div className="parent-header">
        <button className="back-btn" onClick={() => navigate('/')}>← Back to Home</button>
        <div className="parent-logo">
          <span>🎓</span>
          <span>EduCore Parent Portal</span>
        </div>
      </div>

      <div className="parent-container">
        <div className="search-card">
          <div className="search-icon">👨‍👩‍👧</div>
          <h2>View Your Child's Progress</h2>
          <p>Enter your child's Student ID to access their academic records</p>
          <div className="search-row">
            <input
              type="text"
              placeholder="Enter Student ID (e.g. S001)"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="search-btn" onClick={handleSearch}>Search</button>
          </div>
          {error && <div className="search-error">{error}</div>}
          <div className="demo-hint">Demo IDs: S001, S002</div>
        </div>

        {student && (
          <div className="student-results page-enter">
            <div className="student-profile">
              <div className="student-avatar">👨‍🎓</div>
              <div className="student-info">
                <h3>{student.name}</h3>
                <span>{student.grade}</span>
              </div>
              <div className="student-rank">
                <div className="rank-num">#{student.rank}</div>
                <div className="rank-label">of {student.total} students</div>
              </div>
              <div className="student-att">
                <div className="att-num">{student.attendance}</div>
                <div className="att-label">Attendance</div>
              </div>
            </div>

            <div className="results-grid">
              <div className="results-block">
                <h4>📊 Current Grades</h4>
                <div className="grades-list">
                  {student.subjects.map((s) => (
                    <div key={s.name} className="grade-row">
                      <span className="subj-name">{s.name}</span>
                      <div className="grade-bar-wrap">
                        <div className="grade-bar" style={{ width: `${s.score}%` }} />
                      </div>
                      <span className="subj-score">{s.score}%</span>
                      <span className={`grade-badge grade-${s.grade.replace('+', 'plus').replace('-', 'minus')}`}>{s.grade}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="results-block">
                <h4>📈 Performance History</h4>
                <div className="history-list">
                  {student.history.map((h) => (
                    <div key={h.term} className="history-row">
                      <span className="hist-term">{h.term}</span>
                      <span className="hist-avg">{h.avg}</span>
                      <span className="hist-rank">Rank #{h.rank}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
