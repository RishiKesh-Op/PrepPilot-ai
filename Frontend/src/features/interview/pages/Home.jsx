import '../style/home.scss'
import { useInterview } from '../hooks/useInterview.js'
import { useState, useRef } from 'react'
import {useNavigate} from 'react-router'

const Home = () => {

  const {loading, generateReport} = useInterview()
  const [jobDescription, setJobDescription] = useState("")
  const [selfDescription, setSelfDescription] = useState("")
  const resumeInputRef = useRef()
  const navigate = useNavigate()

  const handleGenerateReport = async()=>{
    const resumeFile = resumeInputRef.current.files[0]
    const data = await generateReport({jobDescription, selfDescription, resumeFile})
    navigate(`/interview/${data._id}`)
  }

  if(loading){
    return(
      <main className='loading-screen'>
        <h1>Loading your interview plan...</h1>
      </main>
    )
  }


  return (
    <main className="home">
      <div className="home-card">
        <header className="home-header">
          <h1>Generate your interview report</h1>
          <p>Paste the job description and add your background. We'll prepare a report tailored to the role.</p>
        </header>

        <div className="interview-input-grp">
          <div className="left">
            <div className="input-grp grow">
              <label htmlFor="jobDescription">Job description</label>
              <textarea onChange={(e)=>setJobDescription(e.target.value)} name="jobDescription" id="jobDescription" placeholder="Paste the job description here"></textarea>
            </div>
          </div>

          <div className="right">
            <div className="input-grp">
              <p>
                Resume
                <small className="highlight">Use resume and self description together for best results</small>
              </p>
              <input ref={resumeInputRef} hidden type="file" name="resume" id="resume" accept=".pdf" />
              <label className="file-label" htmlFor="resume">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 16V4" />
                  <path d="M7 9l5-5 5 5" />
                  <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
                </svg>
                Upload resume
                <span>PDF only</span>
              </label>
            </div>

            <div className="input-grp grow">
              <label htmlFor="selfDescription">Self description</label>
              <textarea onChange={(e)=>setSelfDescription(e.target.value)} name="selfDescription" id="selfDescription" placeholder="Describe yourself in a few sentences..."></textarea>
            </div>

            <button onClick={handleGenerateReport} className="button primary-button">Generate interview report</button>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Home
