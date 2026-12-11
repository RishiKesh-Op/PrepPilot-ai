import { useEffect, useState } from 'react'
import '../style/interview.scss'
import { useInterview } from '../hooks/useInterview.js'
import { useParams } from 'react-router'

const sections = [
  { id: 'technical', label: 'Technical questions', key: 'technicalQuestions' },
  { id: 'behavioral', label: 'Behavioral questions', key: 'behavioralQuestions' },
  { id: 'roadmap', label: 'Road Map', key: 'preparationPlan' },
]

const Interview = ()=> {
  const {report, loading, getReportById} = useInterview()
  const {InterviewId} = useParams
  const [activeSection, setActiveSection] = useState('technical')

  useEffect(()=>{
    if(InterviewId) getReportById(InterviewId)
  }, [InterviewId])

  if(loading || !report){
    return(
      <main className='loading-screen'>
        <h1>Loading your interview report...</h1>
      </main>
    )
  }

  const skillGaps = report.skillGaps ?? []
  const activeSectionData = sections.find((s)=> s.id === activeSection)

  return (
    <main className="interview-report">
      <aside className="interview-sidebar" aria-label="Report sections">
        <div className="interview-sidebar-brand">Interview report</div>
        <nav>
          {sections.map((section) => {
            const count = report[section.key]?.length

            return (
              <button
                className={`interview-nav-item${activeSection === section.id ? ' active' : ''}`}
                key={section.id}
                type="button"
                onClick={() => setActiveSection(section.id)}
                aria-current={activeSection === section.id ? 'page' : undefined}
              >
                <span>{section.label}</span>
                {count > 0 && <span className="interview-nav-count">{count}</span>}
              </button>
            )
          })}
        </nav>
      </aside>

      <section className="interview-main" aria-live="polite">
        <header className="interview-main-header">
          <div>
            <p className="interview-eyebrow">YOUR PREPARATION</p>
            <h1>{activeSectionData.label}</h1>
          </div>
          {Number.isFinite(report.matchScore) && (
            <div className="interview-match-score" aria-label={`Match score: ${report.matchScore}%`}>
              <span>{report.matchScore}%</span>
              <small>Match score</small>
            </div>
          )}
        </header>

        {activeSection === 'roadmap' ? (
          <div className="interview-roadmap">
            {(report.preparationPlan ?? []).length ? (
              report.preparationPlan.map((day) => (
                <article className="interview-card roadmap-card" key={day.day}>
                  <div className="roadmap-day">DAY {day.day}</div>
                  <div className="roadmap-content">
                    <h2>{day.focus}</h2>
                    <ul>
                      {(day.tasks ?? []).map((task, index) => (
                        <li key={`${day.day}-${index}`}>{task}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))
            ) : (
              <p className="interview-empty">No preparation plan is available yet.</p>
            )}
          </div>
        ) : (
          <div className="interview-questions">
            {(report[activeSectionData.key] ?? []).length ? (
              report[activeSectionData.key].map((item, index) => (
                <article className="interview-card question-card" key={`${activeSection}-${index}`}>
                  <div className="question-number">{String(index + 1).padStart(2, '0')}</div>
                  <div className="question-content">
                    <h2>{item.question}</h2>
                    {item.intention && (
                      <div className="question-detail">
                        <h3>What they’re looking for</h3>
                        <p>{item.intention}</p>
                      </div>
                    )}
                    {item.answer && (
                      <div className="question-detail answer-detail">
                        <h3>Answer guide</h3>
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                </article>
              ))
            ) : (
              <p className="interview-empty">No questions are available yet.</p>
            )}
          </div>
        )}
      </section>

      <aside className="interview-skills">
        <div className="skills-heading">
          <div>
            <p className="interview-eyebrow">AREAS TO FOCUS ON</p>
            <h2>Skill gaps</h2>
          </div>
          <span className="skills-count">{skillGaps.length}</span>
        </div>
        {skillGaps.length ? (
          <ul className="skill-gap-list">
            {skillGaps.map((gap, index) => (
              <li className="skill-gap" key={`${gap.skill}-${index}`}>
                <span>{gap.skill}</span>
                <span className={`skill-severity severity-${gap.severity?.toLowerCase() ?? 'medium'}`}>
                  {gap.severity ?? 'medium'}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="interview-empty">No skill gaps listed.</p>
        )}
      </aside>
    </main>
  )
}

export default Interview
