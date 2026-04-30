import { useNavigate } from 'react-router-dom'
import { useRef, useState, useEffect, useCallback } from 'react'
import Navbar from '../../components/Navbar'
import { useLang } from '../../context/LangContext'
import './style.css'

const roles = [
  { title: 'Teacher',
    desc: 'Attendance, daily topics & result submission',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="16" r="10"/><path d="M12 56c0-11 9-20 20-20s20 9 20 20"/><path d="M44 28l8-4v10"/><path d="M44 38h8"/></svg>` },
  { title: 'Assistant',
    desc: 'Calendar management & teacher monitoring',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="14" width="44" height="40" rx="4"/><path d="M22 10v8M42 10v8M10 28h44"/><path d="M22 38h6M36 38h6M22 46h6"/></svg>` },
  { title: 'Manager',
    desc: 'Manage students, staff & academic data',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="16" r="10"/><path d="M14 56c0-10 8-18 18-18s18 8 18 18"/><path d="M42 30l6 6-6 6M48 36H36"/></svg>` },
  { title: 'Owner',
    desc: 'Full analytics, rankings & school overview',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="18" r="10"/><path d="M18 14h-4l-2 6h40l-2-6h-4"/><path d="M14 20l4 8h28l4-8"/><path d="M14 56c0-11 8-20 18-20s18 9 18 20"/><path d="M24 38l8-6 8 6"/></svg>` },
  { title: 'Parent',
    desc: "View your child's grades & performance",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="22" cy="16" r="8"/><circle cx="44" cy="20" r="6"/><path d="M6 52c0-9 7-16 16-16s16 7 16 16"/><path d="M44 30c6 0 12 5 12 12"/><circle cx="32" cy="44" r="4"/></svg>` },
]

const features = [
  {
    title: 'Attendance Tracking',
    desc: 'Daily attendance with lock-after-submit integrity',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>`,
  },
  {
    title: 'Lesson Topic Logs',
    desc: 'Teachers submit daily topics — immutable records',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  },
  {
    title: 'Result Management',
    desc: 'Secure grade entry with no post-submission edits',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  },
  {
    title: 'Timetable & Scheduling',
    desc: 'Weekly schedules and teacher assignments',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  },
  {
    title: 'Performance Analytics',
    desc: 'Trends, rankings and yearly comparisons',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  },
  {
    title: 'Role-Based Access',
    desc: 'Scoped, secure access per user role',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  },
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
  const { t } = useLang()
  const iframeRef = useRef(null)
  const playerRef = useRef(null)
  const progressInterval = useRef(null)

  const [ytReady, setYtReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [volume, setVolume] = useState(70)
  const [showVolume, setShowVolume] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)

  // Modal state
  const [showJoin, setShowJoin] = useState(false)
  const [showContact, setShowContact] = useState(false)
  const [joinForm, setJoinForm] = useState({ name:'', email:'', phone:'', role:'Student', message:'' })
  const [parentForm, setParentForm] = useState({ parentName:'', parentPhone:'', parentEmail:'', childName:'', childAge:'', childGrade:'', notes:'' })
  const [joinSent, setJoinSent] = useState(false)
  const [contactForm, setContactForm] = useState({ name:'', email:'', message:'' })
  const [contactSent, setContactSent] = useState(false)

  const handleJoinSubmit = (e) => {
    e.preventDefault()
    setJoinSent(true)
    setTimeout(() => { setShowJoin(false); setJoinSent(false); setJoinForm({ name:'', email:'', phone:'', role:'Student', message:'' }) }, 2000)
  }

  const handleContactSubmit = (e) => {
    e.preventDefault()
    window.location.href = `mailto:manager@hidaya.edu?subject=Message from ${contactForm.name}&body=${encodeURIComponent(contactForm.message)}%0A%0AFrom: ${contactForm.name}%0AEmail: ${contactForm.email}`
    setContactSent(true)
    setTimeout(() => { setShowContact(false); setContactSent(false); setContactForm({ name:'', email:'', message:'' }) }, 2000)
  }

  // Load YouTube IFrame API
  useEffect(() => {
    if (window.YT && window.YT.Player) { initPlayer(); return }
    const tag = document.createElement('script')
    tag.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(tag)
    window.onYouTubeIframeAPIReady = initPlayer
    return () => { window.onYouTubeIframeAPIReady = null }
  }, [])

  function initPlayer() {
    playerRef.current = new window.YT.Player('yt-bg-player', {
      videoId: 'neNawHf9bDg',
      playerVars: {
        autoplay: 1, mute: 1, loop: 1, playlist: 'neNawHf9bDg',
        controls: 0, showinfo: 0, rel: 0, modestbranding: 1, playsinline: 1,
      },
      events: {
        onReady(e) {
          e.target.playVideo()
          setYtReady(true)
          setPlaying(true)
          setDuration(e.target.getDuration())
        },
        onStateChange(e) {
          const YT = window.YT.PlayerState
          if (e.data === YT.PLAYING) {
            setPlaying(true)
            setDuration(playerRef.current.getDuration())
            progressInterval.current = setInterval(() => {
              setCurrent(playerRef.current.getCurrentTime())
            }, 500)
          } else {
            setPlaying(false)
            clearInterval(progressInterval.current)
          }
        },
      },
    })
  }

  function togglePlay() {
    if (!playerRef.current) return
    playing ? playerRef.current.pauseVideo() : playerRef.current.playVideo()
  }

  function stop() {
    if (!playerRef.current) return
    playerRef.current.stopVideo()
    setCurrent(0)
  }

  function seek(delta) {
    if (!playerRef.current) return
    const t = Math.max(0, playerRef.current.getCurrentTime() + delta)
    playerRef.current.seekTo(t, true)
    setCurrent(t)
  }

  function onProgressClick(e) {
    if (!playerRef.current || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    const t = pct * duration
    playerRef.current.seekTo(t, true)
    setCurrent(t)
  }

  function toggleMute() {
    if (!playerRef.current) return
    if (muted) { playerRef.current.unMute(); playerRef.current.setVolume(volume) }
    else { playerRef.current.mute() }
    setMuted(m => !m)
  }

  function onVolumeChange(e) {
    const v = Number(e.target.value)
    setVolume(v)
    if (playerRef.current) {
      playerRef.current.setVolume(v)
      if (v === 0) { playerRef.current.mute(); setMuted(true) }
      else { playerRef.current.unMute(); setMuted(false) }
    }
  }

  function fmt(s) {
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`
  }

  const pct = duration ? (current / duration) * 100 : 0

  return (
    <div className="home">
      <Navbar />

      {/* Hero */}
      <section className="hero">
        <div className="hero-video-wrap">
          <div id="yt-bg-player" className="hero-yt-iframe" />
          <div className="hero-video-overlay" />
        </div>
        <div className="hero-pattern" />
        <div className="hero-inner">
          <div className="hero-bismillah">{t('bismillah')}</div>
          <div className="hero-badge">{t('heroBadge')}</div>
          <h1 className="hero-title">
            {t('heroWelcome')}<br />
            <span className="hero-name">{t('heroName')}</span><br />
            <span className="hero-sub-title">{t('heroSubTitle')}</span>
          </h1>
          <p className="hero-tagline">{t('heroTagline')}</p>
          <p className="hero-desc">{t('heroDesc')}</p>
          <div className="hero-actions">
            <button className="hero-btn-primary" onClick={() => navigate('/role-select')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <rect x="3" y="11" width="18" height="11" rx="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              {t('staffLogin')}
            </button>
            <button className="hero-btn-secondary" onClick={() => navigate('/parent-portal')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              {t('parentPortal')}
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

        {/* ── Media Player Bar ── */}
        <div className="vid-player-bar">
          {/* Left: icon + track info */}
          <div className="vpb-info">
            <div className="vpb-icon">
              <svg viewBox="0 0 28 28" fill="none">
                <circle cx="14" cy="14" r="12" stroke="#c9a84c" strokeWidth="1.5"/>
                <circle cx="14" cy="14" r="4" fill="#c9a84c"/>
                <path d="M14 2 C9 2 6 7 6 14 C6 21 9 26 14 26" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M14 2 C19 2 22 7 22 14 C22 21 19 26 14 26" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="vpb-track">
              <span className="vpb-title">Hidaya Academy</span>
              <span className="vpb-sub">Background Video</span>
            </div>
          </div>

          {/* Center: controls + progress inline */}
          <div className="vpb-center">
            <div className="vpb-controls">
              <button className="vpb-btn" onClick={() => seek(-10)} title="Rewind 10s">
                <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
                  <path d="M11 5V1L6 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H3c0 4.97 4.03 9 9 9s9-4.03 9-9-4.03-9-9-9z"/>
                </svg>
              </button>
              <button className="vpb-btn vpb-play" onClick={togglePlay} title={playing ? 'Pause' : 'Play'}>
                {playing ? (
                  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                    <rect x="5" y="3" width="4" height="18" rx="1"/>
                    <rect x="15" y="3" width="4" height="18" rx="1"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                    <polygon points="5,3 19,12 5,21"/>
                  </svg>
                )}
              </button>
              <button className="vpb-btn" onClick={() => seek(10)} title="Forward 10s">
                <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
                  <path d="M13 5V1l5 5-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9z"/>
                </svg>
              </button>
              <button className="vpb-btn" onClick={stop} title="Stop">
                <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
                  <rect x="4" y="4" width="16" height="16" rx="2"/>
                </svg>
              </button>
            </div>

            <div className="vpb-progress-row">
              <span className="vpb-time">{fmt(current)}</span>
              <div className="vpb-progress-track" onClick={onProgressClick}>
                <div className="vpb-progress-fill" style={{width: `${pct}%`}} />
                <div className="vpb-progress-thumb" style={{left: `${pct}%`}} />
              </div>
              <span className="vpb-time">{fmt(duration)}</span>
            </div>
          </div>

          {/* Right: volume */}
          <div className="vpb-vol-wrap">
            <button
              className={`vpb-vol-btn${muted ? ' vpb-vol-muted' : ''}`}
              onClick={toggleMute}
              onMouseEnter={() => setShowVolume(true)}
              onMouseLeave={() => setShowVolume(false)}
              title={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                  <polygon points="11,5 6,9 2,9 2,15 6,15 11,19"/>
                  <line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                  <polygon points="11,5 6,9 2,9 2,15 6,15 11,19"/>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                </svg>
              )}
            </button>
            {showVolume && (
              <div
                className="vpb-vol-slider-wrap"
                onMouseEnter={() => setShowVolume(true)}
                onMouseLeave={() => setShowVolume(false)}
              >
                <input
                  type="range" min="0" max="100" value={muted ? 0 : volume}
                  onChange={onVolumeChange}
                  className="vpb-vol-slider"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Islamic Banner */}
      <div className="islamic-banner">
        <span>❋</span>
        <span>Knowledge is the light that guides the believer on the path of righteousness</span>
        <span>❋</span>
      </div>

      {/* About */}
      <section className="about-section" id="about">
        <div className="about-bg-pattern" />
        <div className="section-container" style={{position:'relative',zIndex:1}}>

          {/* Top label */}
          <div className="about-top-label">Our History</div>
          <h2 className="about-main-title">About Hidaya Islamic Academy</h2>
          <div className="about-ornament">❖</div>

          {/* Main grid */}
          <div className="about-grid">
            {/* Left — framed image */}
            <div className="about-img-side">
              <div className="about-img-frame">
                <div className="about-img-badge">Est. 2010</div>
                <img
                  src="https://images.unsplash.com/photo-1519817650390-64a93db51149?w=700&h=520&fit=crop&auto=format"
                  alt="Hidaya Islamic Academy"
                  className="about-img"
                />
                <div className="about-img-overlay" />
              </div>
              {/* Floating stat */}
              <div className="about-float-stat">
                <div className="about-float-val">500+</div>
                <div className="about-float-lbl">Students Enrolled</div>
              </div>
            </div>

            {/* Right — text */}
            <div className="about-text-side">
              <p className="about-para">
                Hidaya Islamic Academy has been a beacon of Islamic education since 2010. We combine
                rigorous academic curriculum with deep-rooted Islamic values, preparing students to be
                confident, knowledgeable and God-conscious individuals.
              </p>
              <p className="about-para">
                Our school management system ensures full transparency for parents, accountability for
                teachers, and seamless administration for management — all in one unified platform.
              </p>

              {/* Feature list */}
              <div className="about-features">
                {[
                  {
                    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
                    text: 'Quran & Islamic Studies integrated into curriculum',
                  },
                  {
                    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`,
                    text: '98% pass rate with consistent academic excellence',
                  },
                  {
                    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
                    text: 'Parent portal for real-time progress tracking',
                  },
                  {
                    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
                    text: 'Secure role-based management system',
                  },
                ].map((f, i) => (
                  <div key={i} className="about-feature-item">
                    <span className="about-feature-icon" dangerouslySetInnerHTML={{__html: f.svg}} />
                    <span className="about-feature-text">{f.text}</span>
                  </div>
                ))}
              </div>

              <div className="about-values">
                {['Taqwa', 'Excellence', 'Character', 'Community'].map(v => (
                  <div key={v} className="value-chip">✦ {v}</div>
                ))}
              </div>
              <button className="about-read-more">Explore More →</button>
            </div>
          </div>

        </div>
      </section>

      {/* Academics */}
      <section className="academics-section" id="academics">
        <div className="academics-bg" />
        <div className="section-container" style={{position:'relative',zIndex:1}}>
          <div className="section-label-gold center">Curriculum</div>
          <h2 className="academics-title">Academic Programmes</h2>
          <div className="academics-ornament">❖</div>
          <div className="academics-grid">
            {[
              {
                img: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=500&h=300&fit=crop&auto=format',
                color: '#c9a84c',
                svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
                title: 'Islamic Studies',
                desc: 'Quran, Hadith, Fiqh & Seerah',
              },
              {
                img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=500&h=300&fit=crop&auto=format',
                color: '#0891b2',
                svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
                title: 'Mathematics',
                desc: 'Core numeracy and advanced maths',
              },
              {
                img: 'https://images.unsplash.com/photo-1532094349884-543559059a6b?w=500&h=300&fit=crop&auto=format',
                color: '#16a34a',
                svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/></svg>`,
                title: 'Sciences',
                desc: 'Physics, Chemistry & Biology',
              },
              {
                img: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?w=500&h=300&fit=crop&auto=format',
                color: '#d97706',
                svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 0 1 6.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/></svg>`,
                title: 'Arabic Language',
                desc: 'Classical and modern Arabic',
              },
              {
                img: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=500&h=300&fit=crop&auto=format',
                color: '#7c3aed',
                svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
                title: 'Social Studies',
                desc: 'History, geography & civics',
              },
              {
                img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop&auto=format',
                color: '#0891b2',
                svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
                title: 'ICT & Technology',
                desc: 'Digital literacy and computing',
              },
            ].map((a, i) => (
              <div key={a.title} className="ac-card" style={{'--acc': a.color}}>
                <div className="ac-img-wrap">
                  <img src={a.img} alt={a.title} className="ac-img" />
                  <div className="ac-img-overlay" />
                  <div className="ac-icon-badge">
                    <span dangerouslySetInnerHTML={{__html: a.svg}} />
                  </div>
                </div>
                <div className="ac-body">
                  <div className="ac-title">{a.title}</div>
                  <div className="ac-desc">{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="services-section">
        <div className="services-bg-pattern" />
        <div className="section-container" style={{position:'relative',zIndex:1}}>
          <div className="services-label">What We Offer</div>
          <h2 className="services-title">OUR SERVICES</h2>
          <div className="services-ornament">❖</div>
          <p className="services-sub">
            Hidaya Islamic Academy provides a complete range of educational services,
            combining Islamic values with modern academic excellence.
          </p>
          <div className="services-grid">
            {[
              {
                color: '#c9a84c',
                bg: 'rgba(201,168,76,0.1)',
                svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="16" r="10"/><path d="M12 56c0-11 9-20 20-20s20 9 20 20"/><path d="M44 28l8-4v10M44 38h8"/></svg>`,
                title: 'Teacher Management',
                desc: 'Monitor teacher attendance, daily topics, task completion and performance ratings in real time.',
              },
              {
                color: '#0891b2',
                bg: 'rgba(8,145,178,0.1)',
                svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="16" r="8"/><circle cx="44" cy="20" r="6"/><path d="M8 52c0-9 7-16 16-16s16 7 16 16"/><path d="M44 30c6 0 12 5 12 12"/></svg>`,
                title: 'Student Records',
                desc: 'Manage student profiles, grades, attendance history and performance analytics per term.',
              },
              {
                color: '#16a34a',
                bg: 'rgba(22,163,74,0.1)',
                svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="10" width="44" height="44" rx="4"/><path d="M10 26h44M26 10v44M18 18h4M18 34h4M34 18h12M34 34h12M18 42h4M34 42h12"/></svg>`,
                title: 'Result Management',
                desc: 'CA and final exam grading system with automatic score calculation and grade assignment.',
              },
              {
                color: '#e87c4e',
                bg: 'rgba(232,124,78,0.1)',
                svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M32 8l4 12h12l-10 7 4 12-10-7-10 7 4-12-10-7h12z"/><circle cx="32" cy="32" r="22"/></svg>`,
                title: 'Parent Portal',
                desc: "Parents can view their child's grades, rank, attendance and performance history anytime.",
              },
              {
                color: '#7c3aed',
                bg: 'rgba(124,58,237,0.1)',
                svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="14" width="44" height="40" rx="4"/><path d="M22 10v8M42 10v8M10 28h44M22 38h6M36 38h6M22 46h6"/></svg>`,
                title: 'Schedule & Calendar',
                desc: 'Weekly timetable management, teacher assignments and class scheduling by assistants.',
              },
              {
                color: '#d97706',
                bg: 'rgba(217,119,6,0.1)',
                svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 50l12-20 10 12 8-14 14 22z"/><path d="M10 10h44M10 20h20"/></svg>`,
                title: 'Reports & Analytics',
                desc: 'Comprehensive reports on school performance, rankings and yearly academic comparisons.',
              },
            ].map((s, i) => (
              <div key={i} className="service-card" style={{'--sc':s.color,'--sbg':s.bg}}>
                <div className="service-icon-wrap">
                  <span className="service-svg" style={{color:s.color}} dangerouslySetInnerHTML={{__html:s.svg}} />
                </div>
                <h3 className="service-title">{s.title}</h3>
                <div className="service-divider" />
                <p className="service-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="roles-section">
        <div className="roles-bg-overlay" />
        <div className="section-container" style={{position:'relative',zIndex:1}}>
          <div className="section-label-gold center">Role-Based Access</div>
          <h2 className="roles-title">One Platform, Every Role</h2>
          <div className="roles-ornament">❖</div>
          <div className="roles-connected">
            {roles.map((role, i) => (
              <div key={role.title} className="roles-node-wrap">
                <div className="roles-node">
                  <div className="roles-node-inner">
                    <span
                      className="roles-node-svg"
                      dangerouslySetInnerHTML={{ __html: role.svg }}
                    />
                  </div>
                </div>
                <div className="roles-node-label">{role.title}</div>
                <div className="roles-node-desc">{role.desc}</div>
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
                <div className="feature-icon-wrap" dangerouslySetInnerHTML={{__html: f.svg}} />
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="team-section" id="announcements">
        <div className="section-container">
          <div className="team-top-label">Meet The Experts</div>
          <h2 className="team-title">Our Management Team</h2>
          <div className="team-ornament">❖</div>
          <p className="team-sub">
            Dedicated professionals committed to nurturing the next generation with Islamic values and academic excellence.
          </p>
          <div className="team-grid">
            {[
              {
                img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=480&fit=crop&auto=format&facepad=3',
                name: 'Dr. Ahmad Al-Rashid',
                role: 'School Owner & Director',
                color: '#c9a84c',
              },
              {
                img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=480&fit=crop&auto=format&facepad=3',
                name: 'Ustaz Khalid Hassan',
                role: 'Academic Manager',
                color: '#0891b2',
              },
              {
                img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=480&fit=crop&auto=format&facepad=3',
                name: 'Ustazah Noor Fatima',
                role: 'Senior Assistant',
                color: '#16a34a',
              },
              {
                img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=480&fit=crop&auto=format&facepad=3',
                name: 'Mr. Yusuf Ibrahim',
                role: 'Operations Manager',
                color: '#7c3aed',
              },
            ].map((m, i) => (
              <div key={m.name} className="team-card" style={{'--tc': m.color}}>
                <div className="team-img-wrap">
                  <img src={m.img} alt={m.name} className="team-img" />
                  <div className="team-img-overlay" />
                </div>
                <div className="team-info">
                  <div className="team-social">
                    <a href="#" className="team-social-link" aria-label="Twitter">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    </a>
                    <a href="#" className="team-social-link" aria-label="Facebook">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    </a>
                    <a href="#" className="team-social-link" aria-label="LinkedIn">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </a>
                  </div>
                  <div className="team-name">{m.name}</div>
                  <div className="team-divider" />
                  <div className="team-role">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {/* Map Section */}
      <section className="map-section" id="contact">
        <div className="map-header">
          <div className="map-header-inner">
            <div className="map-label">Find Us</div>
            <h2 className="map-title">Visit Hidaya Islamic Academy</h2>
            <p className="map-sub">Come visit us — we would love to welcome you to our campus.</p>
          </div>
          <div className="map-actions">
            <button className="hero-btn-primary" onClick={() => setShowJoin(true)}>Join Us</button>
            <button className="hero-btn-secondary" onClick={() => setShowContact(true)}>Contact Manager</button>
          </div>
        </div>
        <div className="map-embed-wrap">
          <iframe
            title="Hidaya Islamic Academy — Kombolcha, Kebele 8"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15722.4!2d39.7434!3d11.0816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1644c6b0b0b0b0b1%3A0x0!2sKombolcha%2C+Kebele+8%2C+Ethiopia!5e0!3m2!1sen!2set!4v1700000000000!5m2!1sen!2set"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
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

      {/* ── Join Us Modal ── */}
      {showJoin && (
        <div className="hm-overlay" onClick={() => setShowJoin(false)}>
          <div className="hm-modal" onClick={e => e.stopPropagation()}>
            <button className="hm-close" onClick={() => setShowJoin(false)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            {joinSent ? (
              <div className="hm-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="48" height="48"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/></svg>
                <h3>Application Submitted!</h3>
                <p>We will review your application and contact you soon.</p>
              </div>
            ) : (
              <>
                <div className="hm-modal-head">
                  <div className="hm-modal-icon" style={{background:'linear-gradient(135deg,#c9a84c,#e8c96a)'}}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#0a2416" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
                  </div>
                  <div>
                    <h3 className="hm-modal-title">Join Hidaya Academy</h3>
                    <p className="hm-modal-sub">Select your role to get started</p>
                  </div>
                </div>

                {/* Role selector */}
                <div className="hm-field" style={{marginBottom: 16}}>
                  <label>I am joining as</label>
                  <select value={joinForm.role} onChange={e => setJoinForm({...joinForm, role: e.target.value})}>
                    <option>Student</option>
                    <option>Teacher</option>
                    <option>Parent</option>
                    <option>Staff</option>
                  </select>
                </div>

                {/* Parent registration form */}
                {joinForm.role === 'Parent' ? (
                  <form className="hm-form" onSubmit={handleJoinSubmit}>
                    <div className="hm-section-label">Parent Information</div>
                    <div className="hm-field">
                      <label>Parent Full Name</label>
                      <input type="text" placeholder="Your full name" required value={parentForm.parentName} onChange={e => setParentForm({...parentForm, parentName: e.target.value})} />
                    </div>
                    <div className="hm-row">
                      <div className="hm-field">
                        <label>Phone Number</label>
                        <input type="tel" placeholder="+251 9XX XXX XXX" required value={parentForm.parentPhone} onChange={e => setParentForm({...parentForm, parentPhone: e.target.value})} />
                      </div>
                      <div className="hm-field">
                        <label>Email Address</label>
                        <input type="email" placeholder="your@email.com" value={parentForm.parentEmail} onChange={e => setParentForm({...parentForm, parentEmail: e.target.value})} />
                      </div>
                    </div>

                    <div className="hm-section-label" style={{marginTop:8}}>Child Information</div>
                    <div className="hm-field">
                      <label>Child Full Name</label>
                      <input type="text" placeholder="Child's full name" required value={parentForm.childName} onChange={e => setParentForm({...parentForm, childName: e.target.value})} />
                    </div>
                    <div className="hm-row">
                      <div className="hm-field">
                        <label>Child Age</label>
                        <input type="number" placeholder="e.g. 10" min="4" max="20" required value={parentForm.childAge} onChange={e => setParentForm({...parentForm, childAge: e.target.value})} />
                      </div>
                      <div className="hm-field">
                        <label>Applying for Grade</label>
                        <select value={parentForm.childGrade} onChange={e => setParentForm({...parentForm, childGrade: e.target.value})}>
                          <option value="">Select grade</option>
                          {['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12'].map(g => <option key={g}>{g}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="hm-field">
                      <label>Additional Notes (optional)</label>
                      <textarea placeholder="Any special requirements or notes..." rows={2} value={parentForm.notes} onChange={e => setParentForm({...parentForm, notes: e.target.value})} />
                    </div>
                    <button type="submit" className="hm-submit">Apply Now</button>
                  </form>
                ) : (
                  /* General form for other roles */
                  <form className="hm-form" onSubmit={handleJoinSubmit}>
                    <div className="hm-field">
                      <label>Full Name</label>
                      <input type="text" placeholder="Your full name" required value={joinForm.name} onChange={e => setJoinForm({...joinForm, name: e.target.value})} />
                    </div>
                    <div className="hm-field">
                      <label>Email Address</label>
                      <input type="email" placeholder="your@email.com" required value={joinForm.email} onChange={e => setJoinForm({...joinForm, email: e.target.value})} />
                    </div>
                    <div className="hm-field">
                      <label>Phone Number</label>
                      <input type="tel" placeholder="+251 9XX XXX XXX" value={joinForm.phone} onChange={e => setJoinForm({...joinForm, phone: e.target.value})} />
                    </div>
                    <div className="hm-field">
                      <label>Message (optional)</label>
                      <textarea placeholder="Tell us about yourself..." rows={3} value={joinForm.message} onChange={e => setJoinForm({...joinForm, message: e.target.value})} />
                    </div>
                    <button type="submit" className="hm-submit">Apply Now</button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* ── Contact Manager Modal ── */}
      {showContact && (
        <div className="hm-overlay" onClick={() => setShowContact(false)}>
          <div className="hm-modal" onClick={e => e.stopPropagation()}>
            <button className="hm-close" onClick={() => setShowContact(false)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            {contactSent ? (
              <div className="hm-success">
                <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="48" height="48"><circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/></svg>
                <h3>Message Sent!</h3>
                <p>Your email client will open to complete sending.</p>
              </div>
            ) : (
              <>
                <div className="hm-modal-head">
                  <div className="hm-modal-icon" style={{background:'linear-gradient(135deg,#0891b2,#06b6d4)'}}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <div>
                    <h3 className="hm-modal-title">Contact Manager</h3>
                    <p className="hm-modal-sub">Reach out directly to the academy manager</p>
                  </div>
                </div>

                {/* Manager contact info */}
                <div className="hm-contact-info">
                  <div className="hm-contact-row">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    <div>
                      <div className="hm-contact-label">Phone</div>
                      <a href="tel:+251912345678" className="hm-contact-val">+251 91 234 5678</a>
                    </div>
                  </div>
                  <div className="hm-contact-row">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    <div>
                      <div className="hm-contact-label">Email</div>
                      <a href="mailto:manager@hidaya.edu" className="hm-contact-val">manager@hidaya.edu</a>
                    </div>
                  </div>
                </div>

                <div className="hm-divider">Or send a message</div>

                <form className="hm-form" onSubmit={handleContactSubmit}>
                  <div className="hm-field">
                    <label>Your Name</label>
                    <input type="text" placeholder="Full name" required value={contactForm.name} onChange={e => setContactForm({...contactForm, name: e.target.value})} />
                  </div>
                  <div className="hm-field">
                    <label>Your Email</label>
                    <input type="email" placeholder="your@email.com" required value={contactForm.email} onChange={e => setContactForm({...contactForm, email: e.target.value})} />
                  </div>
                  <div className="hm-field">
                    <label>Message</label>
                    <textarea placeholder="Write your message..." rows={4} required value={contactForm.message} onChange={e => setContactForm({...contactForm, message: e.target.value})} />
                  </div>
                  <button type="submit" className="hm-submit hm-submit-blue">Send Message</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
