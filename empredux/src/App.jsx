import { useState } from 'react'
import './App.css'

const initialClassesHeld = '20'
const initialClassesAttended = '14'
const initialTarget = '75'
const initialPlannedAttendance = '0'

function getAdditionalClasses(total, attended, target) {
  if (total === 0) return null
  if (target === 100) return attended === total ? 0 : null
  return Math.max(0, Math.ceil((target * total - 100 * attended) / (100 - target)))
}

function App() {
  const [classesHeld, setClassesHeld] = useState(initialClassesHeld)
  const [classesAttended, setClassesAttended] = useState(initialClassesAttended)
  const [targetInput, setTargetInput] = useState(initialTarget)
  const [plannedInput, setPlannedInput] = useState(initialPlannedAttendance)
  const [today] = useState(() => new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(new Date()))

  const held = Number(classesHeld)
  const attended = Number(classesAttended)
  const target = Number(targetInput)
  const planned = Number(plannedInput)
  const validClasses = classesHeld.trim() !== ''
    && classesAttended.trim() !== ''
    && Number.isInteger(held)
    && Number.isInteger(attended)
    && held >= 0
    && attended >= 0
    && attended <= held
  const validTarget = targetInput.trim() !== '' && Number.isInteger(target) && target >= 1 && target <= 100
  const validPlan = plannedInput.trim() !== '' && Number.isInteger(planned) && planned >= 0
  const validForm = validClasses && validTarget && validPlan
  const attendance = validClasses && held > 0 ? (attended / held) * 100 : null
  const additionalClasses = validClasses && validTarget
    ? getAdditionalClasses(held, attended, target)
    : null
  const projectedAttendance = validForm && held + planned > 0
    ? ((attended + planned) / (held + planned)) * 100
    : null
  const attendanceStatus = !validForm
    ? 'Check your numbers'
    : attendance === null
      ? 'Add your class count'
      : attendance >= target
        ? 'You’re on track'
        : 'A little more focus'

  return (
    <div className="campus-app">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="CampusTrack home">
          <span className="brand-mark" aria-hidden="true">c</span>
          <span>campus<span className="brand-light">track</span></span>
        </a>

        <div className="workspace-label">STUDENT PORTAL</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#overview">
            <span className="nav-icon" aria-hidden="true">▦</span>
            Attendance
          </a>
          <a className="nav-link" href="#calculator">
            <span className="nav-icon" aria-hidden="true">⌗</span>
            Attendance calculator
          </a>
          <a className="nav-link" href="#guide">
            <span className="nav-icon" aria-hidden="true">ⓘ</span>
            How it works
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <span className="help-icon" aria-hidden="true">?</span>
            <strong>Need some help?</strong>
            <p>Ask your class advisor if you have questions about attendance.</p>
            <a href="mailto:advisor@example.edu">Contact your advisor <span aria-hidden="true">↗</span></a>
          </div>
          <div className="profile">
            <span className="avatar">ST</span>
            <span className="profile-copy"><strong>Student</strong><small>University student</small></span>
            <span className="profile-menu" aria-hidden="true">···</span>
          </div>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <span className="breadcrumbs">Student portal <span>/</span> Attendance</span>
          <div className="topbar-right">
            <span className="today">{today}</span>
            <span className="semester-pill"><span /> Current semester</span>
            <span className="avatar top-avatar" aria-label="Student profile">ST</span>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome" aria-labelledby="welcome-title">
            <div className="welcome-copy-block">
              <p className="eyebrow">YOUR STUDENT DASHBOARD</p>
              <h1 id="welcome-title">Small steps. <span>Big goals.</span></h1>
              <p className="welcome-copy">Keep an eye on your class attendance and see exactly how many more classes you need to reach your goal.</p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <span className="art-sun" />
              <span className="art-book book-back" />
              <span className="art-book book-front" />
              <span className="art-leaf leaf-one" />
              <span className="art-leaf leaf-two" />
              <span className="art-star star-one">✳</span>
              <span className="art-star star-two">✦</span>
            </div>
          </section>

          <div className="section-title-row">
            <div>
              <p className="eyebrow">SEMESTER SNAPSHOT</p>
              <h2>Your attendance</h2>
            </div>
            <span className="live-badge"><span /> Updates as you type</span>
          </div>

          <section className="summary-grid" aria-label="Attendance summary">
            <article className="summary-card attendance-card">
              <div className="card-heading">
                <span className="card-icon attendance-icon" aria-hidden="true">◉</span>
                <span className="card-label">CURRENT ATTENDANCE</span>
              </div>
              <div className="attendance-content">
                <div className="attendance-number">
                  <strong>{attendance === null ? '—' : `${attendance.toFixed(1)}%`}</strong>
                  <span>{attendanceStatus}</span>
                </div>
                <div
                  className="attendance-meter"
                  style={{ '--progress': `${Math.min(attendance ?? 0, 100)}%` }}
                  role="img"
                  aria-label={attendance === null ? 'No attendance recorded' : `${attendance.toFixed(1)} percent attendance`}
                >
                  <div className="meter-inner">
                    <strong>{attendance === null ? '—' : `${Math.round(attendance)}%`}</strong>
                    <span>attended</span>
                  </div>
                </div>
              </div>
              <div className="attendance-footer">
                <span><i className="legend-dot attended-dot" /> Attended <strong>{validClasses ? attended : '—'}</strong></span>
                <span><i className="legend-dot missed-dot" /> Missed <strong>{validClasses ? held - attended : '—'}</strong></span>
              </div>
            </article>

            <article className="summary-card stat-card">
              <div className="card-heading">
                <span className="card-icon attended-icon" aria-hidden="true">✓</span>
                <span className="card-label">CLASSES ATTENDED</span>
              </div>
              <div className="stat-value">{validClasses ? attended : '—'}<span> classes</span></div>
              <p className="stat-caption">Classes you’ve been present for.</p>
              <a className="text-link" href="#calculator">Edit your numbers <span aria-hidden="true">→</span></a>
            </article>

            <article className="summary-card stat-card">
              <div className="card-heading">
                <span className="card-icon total-icon" aria-hidden="true">▤</span>
                <span className="card-label">TOTAL CLASSES HELD</span>
              </div>
              <div className="stat-value">{validClasses ? held : '—'}<span> classes</span></div>
              <p className="stat-caption">Classes scheduled so far this semester.</p>
              <span className="total-note">Enter your totals below to update.</span>
            </article>

            <article className="summary-card target-card">
              <div className="card-heading">
                <span className="card-icon target-icon" aria-hidden="true">◎</span>
                <span className="card-label">TO REACH YOUR TARGET</span>
              </div>
              <div className="stat-value">
                {additionalClasses === null
                  ? '—'
                  : additionalClasses === 0
                    ? 'On track'
                    : additionalClasses}
                {additionalClasses > 0 && <span> more classes</span>}
              </div>
              <p className="stat-caption">
                {additionalClasses === null
                  ? 'Enter valid class numbers to calculate.'
                  : additionalClasses === 0
                    ? `You’ve reached your ${target}% target. Keep it up!`
                    : `Attend your next ${additionalClasses} classes to reach ${target}%.`}
              </p>
              <span className="target-note">Target: {validTarget ? `${target}%` : 'enter 1–100%'}</span>
            </article>
          </section>

          <section className="lower-grid">
            <article className="calculator-card" id="calculator">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">MAKE A PLAN</p>
                  <h2>Attendance calculator</h2>
                </div>
                <span className="section-sparkle" aria-hidden="true">⌁</span>
              </div>
              <p className="action-description">Type in your class counts and choose an attendance goal. Your results update instantly.</p>

              <div className="input-grid">
                <label className="number-field">
                  <span>Classes attended</span>
                  <span className="input-wrap">
                    <input
                      type="number"
                      min="0"
                      max={classesHeld}
                      step="1"
                      inputMode="numeric"
                      value={classesAttended}
                      onChange={(event) => setClassesAttended(event.target.value)}
                      aria-label="Number of classes attended"
                    />
                    <span>classes</span>
                  </span>
                </label>
                <label className="number-field">
                  <span>Total classes held</span>
                  <span className="input-wrap">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      inputMode="numeric"
                      value={classesHeld}
                      onChange={(event) => setClassesHeld(event.target.value)}
                      aria-label="Total number of classes held"
                    />
                    <span>classes</span>
                  </span>
                </label>
                <label className="number-field">
                  <span>Attendance target</span>
                  <span className="input-wrap">
                    <input
                      type="number"
                      min="1"
                      max="100"
                      step="1"
                      inputMode="numeric"
                      value={targetInput}
                      onChange={(event) => setTargetInput(event.target.value)}
                      aria-label="Attendance target percentage"
                    />
                    <span>%</span>
                  </span>
                </label>
                <label className="number-field">
                  <span>Upcoming classes you’ll attend</span>
                  <span className="input-wrap">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      inputMode="numeric"
                      value={plannedInput}
                      onChange={(event) => setPlannedInput(event.target.value)}
                      aria-label="Number of upcoming classes you plan to attend"
                    />
                    <span>classes</span>
                  </span>
                </label>
              </div>

              {!validClasses && (
                <p className="input-error" role="alert">
                  Enter whole numbers of zero or more, and make sure classes attended is not greater than total classes.
                </p>
              )}
              {validClasses && !validTarget && (
                <p className="input-error" role="alert">Your attendance target must be a whole percentage from 1 to 100.</p>
              )}
              {validForm && target === 100 && additionalClasses === null && (
                <p className="input-hint" role="status">A 100% target is only possible if every class held so far was attended.</p>
              )}

              <div className="projection-panel">
                <div className="projection-icon" aria-hidden="true">↗</div>
                <div className="projection-copy">
                  <strong>
                    {projectedAttendance === null
                      ? 'Add classes held to see your projection'
                      : `If you attend the next ${planned} ${planned === 1 ? 'class' : 'classes'}...`}
                  </strong>
                  <span>
                    {projectedAttendance === null
                      ? 'Your estimated attendance will appear here.'
                      : `Your attendance would become ${projectedAttendance.toFixed(1)}%.`}
                  </span>
                </div>
                <div
                  className={`projection-result${projectedAttendance !== null && projectedAttendance >= target ? ' projection-on-track' : ''}`}
                  aria-live="polite"
                >
                  {projectedAttendance === null ? '—' : `${projectedAttendance.toFixed(1)}%`}
                </div>
              </div>
            </article>

            <article className="guide-card" id="guide">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">QUICK GUIDE</p>
                  <h2>Know where you stand</h2>
                </div>
                <span className="guide-icon" aria-hidden="true">✦</span>
              </div>
              <div className="guide-progress">
                <div className="guide-progress-heading">
                  <span>Progress to your target</span>
                  <strong>{validTarget ? `${target}%` : '—'}</strong>
                </div>
                <div className="guide-track">
                  <span style={{ width: `${validTarget ? target : 0}%` }} />
                  {validTarget && (
                    <i
                      className="guide-marker"
                      style={{ left: `${Math.min(attendance ?? 0, 100)}%` }}
                      title={attendance === null ? 'No attendance recorded' : `Current attendance ${attendance.toFixed(1)}%`}
                    />
                  )}
                </div>
                <div className="guide-legend">
                  <span><i className="legend-dot attended-dot" /> Your attendance {attendance === null ? '—' : `${attendance.toFixed(1)}%`}</span>
                  <span><i className="legend-dot target-dot" /> Target</span>
                </div>
              </div>
              <div className="guide-steps">
                <div className="guide-step">
                  <span className="step-number">01</span>
                  <p><strong>Enter your counts</strong><span>Add classes attended and total classes held.</span></p>
                </div>
                <div className="guide-step">
                  <span className="step-number">02</span>
                  <p><strong>Set your target</strong><span>Use your university’s required percentage.</span></p>
                </div>
                <div className="guide-step">
                  <span className="step-number">03</span>
                  <p><strong>Plan ahead</strong><span>Try upcoming classes to see your projected attendance.</span></p>
                </div>
              </div>
              <p className="calculation-note">The class estimate assumes you attend every upcoming class. Check your university’s policy for official records.</p>
            </article>
          </section>

          <footer className="page-footer">
            <span>Stay consistent, and give yourself room to grow.</span>
            <span>CampusTrack <span className="footer-dot">·</span> Personal attendance planner</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
