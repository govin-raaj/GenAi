import React, { useState, useRef } from 'react'
import { useInterview } from '../hooks/useInterview'
import { useNavigate } from 'react-router'
import Loader from '../../../components/Loader'
import {
    homePageStyle,
    pageHeaderStyle,
    pageHeaderH1Style,
    pageHeaderPStyle,
    highlightStyle,
    interviewCardStyle,
    interviewCardBodyStyle,
    panelStyle,
    panelHeaderStyle,
    panelIconStyle,
    panelHeaderH2Style,
    panelTextareaStyle,
    panelTextareaShortStyle,
    panelDividerStyle,
    sectionLabelStyle,
    dropzoneStyle,
    dropzoneIconStyle,
    dropzoneTitleStyle,
    dropzoneSubtitleStyle,
    orDividerStyle,
    orDividerRuleStyle,
    infoBoxStyle,
    infoBoxIconStyle,
    infoBoxPStyle,
    infoBoxStrongStyle,
    generateBtnStyle,
    recentReportsStyle,
    reportsListStyle,
    reportItemStyle,
    reportItemH3Style,
    reportMetaStyle,
    matchScoreStyle,
    scoreHighStyle,
    scoreMidStyle,
    scoreLowStyle,
    interviewCardFooterStyle,
    pageFooterStyle,
    pageFooterLinkStyle,
} from '../../../styles/homeStyles'

const Home = () => {

    const { loading, generateReport, reports } = useInterview()
    const [ jobDescription, setJobDescription ] = useState("")
    const [ selfDescription, setSelfDescription ] = useState("")
    const resumeInputRef = useRef()

    const navigate = useNavigate()

    const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current.files[0]
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        navigate(`/interview/${data._id}`)
    }

    if (loading) {
        return <Loader label='Loading your interview plan...' />
    }

    return (
        <div className={homePageStyle}>
            <header className={pageHeaderStyle}>
                <h1 className={pageHeaderH1Style}>Create Your Custom <span className={highlightStyle}>Interview Plan</span></h1>
                <p className={pageHeaderPStyle}>Let our AI analyze the job requirements and your unique profile to build a winning strategy.</p>
            </header>

            <div className={interviewCardStyle}>
                <div className={interviewCardBodyStyle}>
                    <div className={panelStyle}>
                        <div className={panelHeaderStyle}>
                            <span className={panelIconStyle}>
                                <svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><rect x='2' y='7' width='20' height='14' rx='2' ry='2' /><path d='M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16' /></svg>
                            </span>
                            <h2 className={panelHeaderH2Style}>Target Job Description</h2>
                            <span className='inline-flex items-center px-2 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-[0.16em] text-rose-300 bg-rose-500/10 border border-rose-500/20'>Required</span>
                        </div>
                        <textarea
                            onChange={(e) => { setJobDescription(e.target.value) }}
                            className={panelTextareaStyle}
                            placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                            maxLength={5000}
                        />
                        <div className='text-sm text-slate-500'>0 / 5000 chars</div>
                    </div>

                    <div className={panelDividerStyle} />

                    <div className={panelStyle}>
                        <div className={panelHeaderStyle}>
                            <span className={panelIconStyle}>
                                <svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' /><circle cx='12' cy='7' r='4' /></svg>
                            </span>
                            <h2 className={panelHeaderH2Style}>Your Profile</h2>
                        </div>

                        <div className='flex flex-col gap-3'>
                            <label className={sectionLabelStyle}>
                                Upload Resume
                                <span className='inline-flex items-center px-2 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-[0.16em] text-emerald-300 bg-emerald-500/10 border border-emerald-500/20'>Best Results</span>
                            </label>
                            <label className={`${dropzoneStyle} hover:border-pink-500 hover:bg-pink-500/5`}>
                                <span className={dropzoneIconStyle}>
                                    <svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><polyline points='16 16 12 12 8 16' /><line x1='12' y1='12' x2='12' y2='21' /><path d='M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3' /></svg>
                                </span>
                                <p className={dropzoneTitleStyle}>Click to upload or drag & drop</p>
                                <p className={dropzoneSubtitleStyle}>PDF or DOCX (Max 5MB)</p>
                                <input ref={resumeInputRef} hidden type='file' id='resume' name='resume' accept='.pdf,.docx' />
                            </label>
                        </div>

                        <div className={orDividerStyle}>
                            <span className={orDividerRuleStyle} />
                            <span>OR</span>
                            <span className={orDividerRuleStyle} />
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label className='inline-flex items-center gap-2 text-sm font-medium text-slate-200' htmlFor='selfDescription'>Quick Self-Description</label>
                            <textarea
                                onChange={(e) => { setSelfDescription(e.target.value) }}
                                id='selfDescription'
                                name='selfDescription'
                                className={`${panelTextareaStyle} ${panelTextareaShortStyle}`}
                                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                            />
                        </div>

                        <div className={infoBoxStyle}>
                            <span className={infoBoxIconStyle}>
                                <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='currentColor'><circle cx='12' cy='12' r='10' /><line x1='12' y1='8' x2='12' y2='12' stroke='#1a1f27' strokeWidth='2' /><line x1='12' y1='16' x2='12.01' y2='16' stroke='#1a1f27' strokeWidth='2' /></svg>
                            </span>
                            <p className={infoBoxPStyle}><strong className={infoBoxStrongStyle}>Either a Resume or a Self Description</strong> is required to generate a personalized plan.</p>
                        </div>
                    </div>
                </div>

                <div className={interviewCardFooterStyle}>
                    <span className='text-xs text-slate-500'>AI-Powered Strategy Generation • Approx 30s</span>
                    <button
                        onClick={handleGenerateReport}
                        className={generateBtnStyle}
                    >
                        <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='currentColor'><path d='M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z' /></svg>
                        Generate My Interview Strategy
                    </button>
                </div>
            </div>

            {reports.length > 0 && (
                <section className='flex flex-col gap-3 w-full max-w-6xl'>
                    <h2 className='text-lg font-semibold text-slate-100'>My Recent Interview Plans</h2>
                    <div className='flex flex-wrap gap-3'>
                        {reports.map(report => (
                            <button
                                key={report._id}
                                onClick={() => navigate(`/interview/${report._id}`)}
                                className='flex-1 min-w-[260px] bg-[#161b22] border border-slate-800 rounded-2xl p-5 text-left transition duration-200 hover:border-pink-500'
                            >
                                <h3 className='text-base font-semibold text-slate-100 mb-2'>{report.title || 'Untitled Position'}</h3>
                                <p className='text-sm text-slate-500 mb-2'>Generated on {new Date(report.createdAt).toLocaleDateString()}</p>
                                <p className={`text-sm font-semibold ${report.matchScore >= 80 ? 'text-emerald-400' : report.matchScore >= 60 ? 'text-amber-400' : 'text-rose-400'}`}>Match Score: {report.matchScore}%</p>
                            </button>
                        ))}
                    </div>
                </section>
            )}

            <footer className='flex flex-wrap gap-4 justify-center text-xs text-slate-500 p-6'>
                <a href='#' className='transition hover:text-slate-100'>Privacy Policy</a>
                <a href='#' className='transition hover:text-slate-100'>Terms of Service</a>
                <a href='#' className='transition hover:text-slate-100'>Help Center</a>
            </footer>
        </div>
    )
}

export default Home
