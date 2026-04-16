import { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import StatCard from '../../components/StatCard'
import DashboardCard from '../../components/DashboardCard'
import './style.css'

const sidebarItems = [
  { id: 'overview',   icon: '🏠', label: 'Overview' },
  { id: 'analytics',  icon: '📈', label: 'Analytics' },
  { id: 'teachers',   icon: '👨‍🏫', label: 'Teacher Performance' },
  { id: 'ranking',    icon: '🏆', label: 'School Ranking' },
  { id: 'strategic',  icon: '🎯', label: 'Strategic Control' },
]

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
const perfData = [72, 75, 78, 80, 83, 87]
const enrollData = [210, 218, 225, 230, 240, 248]

export default function OwnerDashboard() {
  const [active, setActive] = useState('overview')

  const renderContent = () => {
    switch (active) {
      case 'overview':
        return (
          <div className="dash-content page-enter">
            <div className="dash-welcome">
              <h2>Owner Dashboard 👑</h2>
              <p>Full academy overview and strategic control</p>
            </div>
            <div className="stats-row">
              <StatCard icon="👨‍🎓" label="Total Students" value="248" color="#d97706" trend="+12 this term" />
              <StatCard icon="👨‍🏫" label="Total Teachers" value="18" color="#1a73e8" trend="+2 this year" />
              <StatCard icon="👥" label="Total Staff" value="26" color="#7c3aed" />
              <StatCard icon="📈" label="Growth Rate" value="+8.4%" color="#00c896" trend="vs last year" />
            </div>
            <div className="cards-grid" style={{ marginTop: 24 }}>
              <DashboardCard icon="📈" title="Academic Performance Trends" description="Monthly performance charts and analysis" color="#d97706" />
              <DashboardCard icon="👨‍🏫" title="Teacher Performance Summary" description="Rankings, attendance, task completion" color="#1a73e8" />
              <DashboardCard icon="🏆" title="School Ranking System" description="Internal and external ranking metrics" color="#7c3aed" />
              <DashboardCard icon="🎯" title="Strategic Control" description="Full academy overview and yearly comparison" color="#00c896" />
            </div>
          </div>
        )

      case 'analytics':
        return (
          <div className="dash-content page-enter">
            <h2 className="section-heading">📈 Academic Performance Trends</h2>
            <div className="chart-section">
              <div className="chart-card">
                <div className="chart-title">Average Score Trend (%)</div>
                <div className="bar-chart">
                  {months.map((m, i) => (
                    <div key={m} className="bar-col">
                      <div className="bar-value">{perfData[i]}%</div>
                      <div className="bar" style={{ height: `${perfData[i]}%`, background: 'linear-gradient(180deg, #d97706, #f59e0b)' }} />
                      <div className="bar-label">{m}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="chart-card">
                <div className="chart-title">Student Enrollment</div>
                <div className="bar-chart">
                  {months.map((m, i) => (
                    <div key={m} className="bar-col">
                      <div className="bar-value">{enrollData[i]}</div>
                      <div className="bar" style={{ height: `${(enrollData[i] / 260) * 100}%`, background: 'linear-gradient(180deg, #1a73e8, #60a5fa)' }} />
                      <div className="bar-label">{m}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 'teachers':
        return (
          <div className="dash-content page-enter">
            <h2 className="section-heading">👨‍🏫 Teacher Performance Summary</h2>
            <div className="owner-teacher-list">
              {[
                { name: 'Ms. Sara',   subject: 'Science', att: 100, tasks: 100, score: 98 },
                { name: 'Ms. Fatima', subject: 'History', att: 92,  tasks: 100, score: 94 },
                { name: 'Mr. Ali',    subject: 'Math',    att: 95,  tasks: 87,  score: 90 },
                { name: 'Mr. Omar',   subject: 'English', att: 88,  tasks: 55,  score: 72 },
              ].map((t, i) => (
                <div key={t.name} className="owner-teacher-row">
                  <div className="owner-rank">#{i + 1}</div>
                  <div className="owner-teacher-info">
                    <div className="owner-teacher-name">{t.name}</div>
                    <div className="owner-teacher-sub">{t.subject}</div>
                  </div>
                  <div className="owner-metrics">
                    <div className="metric"><span>Attendance</span><strong>{t.att}%</strong></div>
                    <div className="metric"><span>Tasks</span><strong>{t.tasks}%</strong></div>
                    <div className="metric"><span>Score</span><strong className="score-highlight">{t.score}</strong></div>
                  </div>
                  <div className="owner-bar-wrap">
                    <div className="owner-bar" style={{ width: `${t.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'ranking':
        return (
          <div className="dash-content page-enter">
            <h2 className="section-heading">🏆 School Ranking System</h2>
            <div className="ranking-grid">
              {[
                { grade: 'Grade 9A', avg: '91%', rank: 1, students: 32 },
                { grade: 'Grade 8B', avg: '87%', rank: 2, students: 30 },
                { grade: 'Grade 8A', avg: '84%', rank: 3, students: 31 },
                { grade: 'Grade 7A', avg: '79%', rank: 4, students: 28 },
                { grade: 'Grade 7B', avg: '76%', rank: 5, students: 29 },
              ].map((r) => (
                <div key={r.grade} className={`rank-card rank-${r.rank}`}>
                  <div className="rank-medal">{r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : r.rank === 3 ? '🥉' : `#${r.rank}`}</div>
                  <div className="rank-grade">{r.grade}</div>
                  <div className="rank-avg">{r.avg}</div>
                  <div className="rank-students">{r.students} students</div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'strategic':
        return (
          <div className="dash-content page-enter">
            <h2 className="section-heading">🎯 Strategic Control</h2>
            <div className="yearly-compare">
              <div className="compare-card">
                <div className="compare-year">2025</div>
                <div className="compare-stats">
                  <div className="compare-stat"><span>Students</span><strong>229</strong></div>
                  <div className="compare-stat"><span>Avg Score</span><strong>79%</strong></div>
                  <div className="compare-stat"><span>Pass Rate</span><strong>91%</strong></div>
                </div>
              </div>
              <div className="compare-arrow">→</div>
              <div className="compare-card compare-current">
                <div className="compare-year">2026 (Current)</div>
                <div className="compare-stats">
                  <div className="compare-stat"><span>Students</span><strong>248 ↑</strong></div>
                  <div className="compare-stat"><span>Avg Score</span><strong>87% ↑</strong></div>
                  <div className="compare-stat"><span>Pass Rate</span><strong>96% ↑</strong></div>
                </div>
              </div>
            </div>
            <div className="strategic-actions">
              {['View Full Academy Report', 'Export Yearly Data', 'Set Academic Goals', 'Review System Policies'].map((a) => (
                <button key={a} className="strategic-btn">{a}</button>
              ))}
            </div>
          </div>
        )

      default: return null
    }
  }

  return (
    <div className="dashboard-layout">
      <Sidebar role="owner" items={sidebarItems} active={active} onSelect={setActive} />
      <main className="dashboard-main">{renderContent()}</main>
    </div>
  )
}
