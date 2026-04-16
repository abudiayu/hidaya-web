import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import './style.css'

const roles = [
  { icon: '👨‍🏫', title: 'Teacher',   desc: 'Attendance, daily topics & result submission', color: '#c9a84c' },
  { icon: '👨‍💼', title: 'Assistant',  desc: 'Calendar management & teacher monitoring',     color: '#4caf8c' },
  { icon: '🏢',   title: 'Manager',   desc: 'Manage students, staff & academic data',        color: '#5b8dd9' },
  { icon: '👑',   title: 'Owner',     desc: 'Full analytics, rankings & school overview',    color: '#9b6dff' },
  { icon: '👨‍👩‍👧', title: 'Parent',    desc: 'View your child\'s grades & performance',       color: '#e87c4e' },
]

const features = [
  { icon: '📋', title: 'Attendance Tracking',    desc: 'Daily attendance with lock-after-submit integrity' },
  { icon: '📚', title: 'Lesson Topic Logs',      desc: 'Teachers submit daily topics — immutable records' },
  { icon: '📊', title: 'Result Management',      desc: 'Secure grade entry with no post-submission edits' },
  { icon: '📅', title: 'Timetable & Scheduling', desc: 'Weekly schedules and teacher assignments' },
  { icon: '📈', title: 'Performance Analytics',  desc: 'Trends, rankings and yearly comparisons' },
  { icon: '🔒', title: 'Role-Based Access',      desc: 'Scoped, secure access per user role' },
]

const flowSteps = [
  { icon: '🌐', label: 'Public Website',  sub: 'Info, history, announcements' },
  { icon: '🔐', label: 'Role Selection',  sub: 'Staff or Parent' },
  { icon: '✅', label: 'Login',           sub: 'Role-based authentication' },
  { icon: '🖥️', label: 'Dashboard',       sub: 'Personalized per role' },
]

const announcements = [
  { date: 'Apr 14', title: 'Term 2 Examination Schedule Released',       tag: 'Academic' },
  { date: 'Apr 10', title: 'Parent-Teacher Meeting — Friday April 20th', tag: 'Event' },
  { date: 'Apr 5',  title: 'New Attendance Policy Effective May 1st',    tag: 'Policy' },
  { date: 'Mar 28', title: 'Quran Recitation Competition — Results Out', tag: 'Achievement' },
]

const academics = [
  { icon: '📖', title: 'Islamic Studies',    desc: 'Quran, Hadith, Fiqh & Seerah' },
  { icon: '🔢', title: 'Mathematics',        desc: 'Core numeracy and advanced maths' },
  { icon: '🔬', title: 'Sciences',           desc: 'Physics, Chemistry & Biology' },
  { icon: '✍️', title: 'Arabic Language',    desc: 'Classical and modern Arabic' },
  { icon: '🌍', title: 'Social Studies',     desc: 'History, geography & civics' },
  { icon: '💻', title: 'ICT & Technology',   desc: 'Digital literacy and computing' },
]

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="home">
      <Navbar />

      {/* Hero */}
      <section className="hero">
        <div className="hero-pattern" />
        <div className="hero-inner">
          <div className="hero-bismillah">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>
          <div className="hero-badge">☪ Islamic Academy — Est. 2010</div>
          <h1 className="hero-title">
            Welcome to<br />
            <span className="hero-name">Hidaya</span><br />
            <span className="hero-sub-title">Islamic Academy</span>
          </h1>
          <p className="hero-tagline">
            "Seeking knowledge is an obligation upon every Muslim." — Prophet Muhammad ﷺ
          </p>
          <p className="hero-desc">
            Nurturing minds with Islamic values and academic excellence.
            A complete school management system for students, teachers, parents and staff.
          </p>
          <div className="hero-actions">
            <button className="hero-btn-primary" onClick={() => navigate('/role-select')}>
              👨‍🏫 Staff Login
            </button>
            <button className="hero-btn-secondary" onClick={() => navigate('/parent-portal')}>
              👨‍👩‍👧 Parent Portal
            </button>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><span>500+</span>Students</div>
            <div className="hero-divider" />
            <div className="hero-stat"><span>40+</span>Teachers</div>
            <div className="hero-divider" />
            <div className="hero-stat"><span>15+</span>Years</div>
            <div className="hero-divider" />
            <div className="hero-stat"><span>5</span>Role Levels</div>
          </div>
        </div>
        <div className="hero-ornament hero-ornament-left">❋</div>
        <div className="hero-ornament hero-ornament-right">❋</div>
      </section>

      {/* Islamic Banner */}
      <div className="islamic-banner">
        <span>❋</span>
        <span>Knowledge is the light that guides the believer on the path of righteousness</span>
        <span>❋</span>
      </div>

      {/* About */}
      <section className="about-section" id="about">
        <div className="section-container">
          <div className="about-grid">
            <div className="about-text">
              <div className="section-label-gold">About Hidaya</div>
              <h2 className="section-title-light">Rooted in Faith,<br />Built for Excellence</h2>
              <p>Hidaya Islamic Academy has been a beacon of Islamic education since 2010. We combine rigorous academic curriculum with deep-rooted Islamic values, preparing students to be confident, knowledgeable and God-conscious individuals.</p>
              <p>Our school management system ensures full transparency for parents, accountability for teachers, and seamless administration for management.</p>
              <div className="about-values">
                {['Taqwa (God-consciousness)', 'Academic Excellence', 'Character Building', 'Community Service'].map(v => (
                  <div key={v} className="value-chip">✦ {v}</div>
                ))}
              </div>
            </div>
            <div className="about-visual">
              <div className="about-card-stack">
                <div className="about-stat-card">
                  <div className="asc-img-wrap">
                    <img src="https://images.unsplash.com/photo-1564769662533-4f00a87b4056?w=120&h=80&fit=crop&auto=format" alt="Mosque" />
                  </div>
                  <div className="asc-value">15+</div>
                  <div className="asc-label">Years of Excellence</div>
                </div>
                <div className="about-stat-card">
                  <div className="asc-img-wrap">
                    <img src="https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=120&h=80&fit=crop&auto=format" alt="Trophy" />
                  </div>
                  <div className="asc-value">98%</div>
                  <div className="asc-label">Pass Rate</div>
                </div>
                <div className="about-stat-card">
                  <div className="asc-img-wrap">
                    <img src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=120&h=80&fit=crop&auto=format" alt="Quran" />
                  </div>
                  <div className="asc-value">200+</div>
                  <div className="asc-label">Quran Graduates</div>
                </div>
                <div className="about-stat-card">
                  <div className="asc-img-wrap">
                    <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=120&h=80&fit=crop&auto=format" alt="Alumni" />
                  </div>
                  <div className="asc-value">1200+</div>
                  <div className="asc-label">Alumni</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academics */}
      <section className="academics-section" id="academics">
        <div className="section-container">
          <div className="section-label-gold center">Curriculum</div>
          <h2 className="section-title-dark center">Academic Programmes</h2>
          <div className="academics-grid">
            {[
              { icon: '📖', title: 'Islamic Studies',  desc: 'Quran, Hadith, Fiqh & Seerah',       img: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&h=220&fit=crop&auto=format' },
              { icon: '🔢', title: 'Mathematics',      desc: 'Core numeracy and advanced maths',    img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=220&fit=crop&auto=format' },
              { icon: '🔬', title: 'Sciences',         desc: 'Physics, Chemistry & Biology',        img: 'https://images.unsplash.com/photo-1532094349884-543559059a6b?w=400&h=220&fit=crop&auto=format' },
              { icon: '✍️', title: 'Arabic Language',  desc: 'Classical and modern Arabic',         img: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?w=400&h=220&fit=crop&auto=format' },
              { icon: '🌍', title: 'Social Studies',   desc: 'History, geography & civics',         img: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=220&fit=crop&auto=format' },
              { icon: '💻', title: 'ICT & Technology', desc: 'Digital literacy and computing',      img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=220&fit=crop&auto=format' },
            ].map(a => (
              <div key={a.title} className="academic-card">
                <div className="ac-img-wrap">
                  <img src={a.img} alt={a.title} />
                  <div className="ac-img-overlay" />
                </div>
                <div className="ac-body">
                  <div className="ac-icon-row">
                    <span className="ac-icon">{a.icon}</span>
                    <span className="ac-title">{a.title}</span>
                  </div>
                  <div className="ac-desc">{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* System Flow */}
      <section className="flow-section">
        <div className="section-container">
          <div className="section-label-gold center">System Overview</div>
          <h2 className="section-title-light center">How the Portal Works</h2>
          <div className="flow-steps">
            {flowSteps.map((step, i) => (
              <div key={i} className="flow-step-wrapper">
                <div className="flow-step">
                  <div className="flow-step-num">{i + 1}</div>
                  <span className="flow-step-icon">{step.icon}</span>
                  <div className="flow-step-label">{step.label}</div>
                  <div className="flow-step-sub">{step.sub}</div>
                </div>
                {i < flowSteps.length - 1 && <div className="flow-arrow">→</div>}
              </div>
            ))}
          </div>
          <div className="flow-roles">
            {['Teacher → Teacher Dashboard', 'Parent → Parent Portal', 'Assistant → Assistant Dashboard', 'Manager → Manager Dashboard', 'Owner → Owner Dashboard'].map(r => (
              <div key={r} className="flow-role-chip">{r}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="roles-section">
        <div className="section-container">
          <div className="section-label-gold center">Role-Based Access</div>
          <h2 className="section-title-dark center">One Platform, Every Role</h2>
          <div className="roles-grid">
            {roles.map(role => (
              <div key={role.title} className="role-card" style={{ '--role-color': role.color }}>
                <div className="role-icon-wrap" style={{ '--role-color': role.color }}>
                  <span>{role.icon}</span>
                </div>
                <div className="role-title">{role.title}</div>
                <div className="role-desc">{role.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="section-container">
          <div className="section-label-gold center">Core Features</div>
          <h2 className="section-title-dark center">Everything You Need</h2>
          <div className="features-grid">
            {features.map(f => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon-wrap">{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="announcements-section" id="announcements">
        <div className="section-container">
          <div className="section-label-gold center">Latest</div>
          <h2 className="section-title-light center">Announcements</h2>
          <div className="ann-list">
            {announcements.map(a => (
              <div key={a.title} className="ann-item">
                <div className="ann-date-box">
                  <span>{a.date.split(' ')[0]}</span>
                  <span>{a.date.split(' ')[1]}</span>
                </div>
                <div className="ann-body">
                  <div className="ann-title">{a.title}</div>
                  <span className="ann-tag">{a.tag}</span>
                </div>
                <div className="ann-arrow">→</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-pattern" />
        <div className="cta-inner">
          <div className="cta-arabic">اللَّهُمَّ انْفَعْنَا بِمَا عَلَّمْتَنَا</div>
          <h2>Ready to Get Started?</h2>
          <p>Access your personalized dashboard and stay connected with Hidaya Academy.</p>
          <div className="cta-buttons">
            <button className="hero-btn-primary" onClick={() => navigate('/role-select')}>Staff Login</button>
            <button className="hero-btn-secondary" onClick={() => navigate('/parent-portal')}>Parent Portal</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-emblem">☪</div>
            <div>
              <div className="footer-name">Hidaya Islamic Academy</div>
              <div className="footer-tagline-small">Nurturing Minds, Strengthening Faith</div>
            </div>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <div className="footer-col-title">Quick Links</div>
              <a href="#about">About Us</a>
              <a href="#academics">Academics</a>
              <a href="#announcements">Announcements</a>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Portal</div>
              <span onClick={() => navigate('/role-select')} className="footer-link">Staff Login</span>
              <span onClick={() => navigate('/parent-portal')} className="footer-link">Parent Portal</span>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Contact</div>
              <span>📍 123 Academy Road</span>
              <span>📞 +1 (555) 000-0000</span>
              <span>✉️ info@hidaya.edu</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Hidaya Islamic Academy — All rights reserved</span>
          <span className="footer-hadith">"Seek knowledge from the cradle to the grave"</span>
        </div>
      </footer>
    </div>
  )
}
