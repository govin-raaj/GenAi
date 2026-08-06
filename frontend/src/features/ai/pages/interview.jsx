import React, { useState } from 'react'
import { useInterview } from '../hooks/useInterview'
import { useAuth } from '../../auth/hooks/useAuth'
import { useNavigate } from 'react-router'
import Loader from '../../../components/Loader'
import {
  interviewStyles,
} from '../../../styles/interviewStyles'

const NAV_ITEMS = [
    { id: 'technical', label: 'Technical Questions', icon: (<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><polyline points='16 18 22 12 16 6' /><polyline points='8 6 2 12 8 18' /></svg>) },
    { id: 'behavioral', label: 'Behavioral Questions', icon: (<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' /></svg>) },
    { id: 'roadmap', label: 'Road Map', icon: (<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><polygon points='3 11 22 2 13 21 11 13 3 11' /></svg>) },
]

const QuestionCard = ({ item, index }) => {
    const [ open, setOpen ] = useState(false)
    return (
        <div className={interviewStyles.qCardStyle}>
            <div className={interviewStyles.qCardHeaderStyle} onClick={() => setOpen(o => !o)}>
                <span className={interviewStyles.qCardIndexStyle}>Q{index + 1}</span>
                <p className={interviewStyles.qCardQuestionStyle}>{item.question}</p>
                <span className={`${interviewStyles.qCardChevronStyle} ${open ? 'rotate-180 text-pink-500' : ''}`}>
                    <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><polyline points='6 9 12 15 18 9' /></svg>
                </span>
            </div>
            {open && (
                <div className={interviewStyles.qCardBodyStyle}>
                    <div className={interviewStyles.qCardSectionStyle}>
                        <span className={`${interviewStyles.qCardTagStyle} ${interviewStyles.qCardTagIntentionStyle}`}>Intention</span>
                        <p className={interviewStyles.qCardSectionPStyle}>{item.intention}</p>
                    </div>
                    <div className={interviewStyles.qCardSectionStyle}>
                        <span className={`${interviewStyles.qCardTagStyle} ${interviewStyles.qCardTagAnswerStyle}`}>Model Answer</span>
                        <p className={interviewStyles.qCardSectionPStyle}>{item.answer}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

const RoadMapDay = ({ day }) => (
    <div className={interviewStyles.roadmapDayStyle}>
        <div className='absolute left-[21px] top-5 w-3.5 h-3.5 rounded-full bg-[#161b22] border-2 border-pink-500'></div>
        <div className='flex items-center gap-3'>
            <span className={interviewStyles.roadmapBadgeStyle}>Day {day.day}</span>
            <h3 className={interviewStyles.roadmapFocusStyle}>{day.focus}</h3>
        </div>
        <ul className={interviewStyles.roadmapTasksStyle}>
            {day.tasks.map((task, i) => (
                <li key={i} className={interviewStyles.roadmapTaskLiStyle}>
                    <span className={interviewStyles.roadmapBulletStyle} />
                    {task}
                </li>
            ))}
        </ul>
    </div>
)

const Interview = () => {
    const [ activeNav, setActiveNav ] = useState('technical')
    const { loading: authLoading, handleLogout } = useAuth()
    const { report, loading, error } = useInterview()
    const navigate = useNavigate()

    const handleBack = () => {
        // Prefer going back in history so the user returns to wherever they came
        // from (e.g. the home page's recent reports list), but fall back to home
        // if this report was opened directly (no in-app history to go back to).
        if (window.history.state && window.history.state.idx > 0) {
            navigate(-1)
        } else {
            navigate('/')
        }
    }

    const handleLogoutClick = async () => {
        try {
            await handleLogout()
        } catch (err) {
            console.error('Logout click error:', err)
        }
    }

    if (loading) {
        return <Loader label='Loading your interview plan...' />
    }

    if (error || !report) {
        return (
            <main className='min-h-screen flex items-center justify-center bg-[#0d1117] px-4 py-10'>
                <div className='w-full max-w-md flex flex-col items-center gap-4 text-center'>
                    <div role='alert' className='w-full flex items-start gap-2 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20'>
                        <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='text-rose-400 shrink-0 mt-0.5'><circle cx='12' cy='12' r='10' /><line x1='12' y1='8' x2='12' y2='12' /><line x1='12' y1='16' x2='12.01' y2='16' /></svg>
                        <p className='text-sm text-rose-300 text-left'>{error || 'This interview report could not be found.'}</p>
                    </div>
                    <button type='button' onClick={handleBack} className={interviewStyles.backButtonStyle}>
                        <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><line x1='19' y1='12' x2='5' y2='12' /><polyline points='12 19 5 12 12 5' /></svg>
                        Back
                    </button>
                </div>
            </main>
        )
    }

    const scoreColor = report.matchScore >= 80 ? 'border-emerald-400 text-emerald-400' : report.matchScore >= 60 ? 'border-amber-400 text-amber-400' : 'border-rose-400 text-rose-400'

    return (
        <div className={interviewStyles.interviewPageStyle}>
            <div className={interviewStyles.interviewLayoutStyle}>
                <nav className={interviewStyles.interviewNavStyle}>
                    <div className='space-y-3'>
                        <button type='button' onClick={handleBack} className={interviewStyles.backButtonStyle}>
                            <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><line x1='19' y1='12' x2='5' y2='12' /><polyline points='12 19 5 12 12 5' /></svg>
                            Back
                        </button>
                        <button type='button' onClick={handleLogoutClick} disabled={authLoading} className='inline-flex w-full items-center justify-center rounded-2xl border border-slate-800 bg-slate-950 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-pink-500 hover:bg-pink-500/10 disabled:opacity-50 disabled:cursor-not-allowed'>
                            Logout
                        </button>
                        <p className={interviewStyles.interviewNavLabelStyle}>Sections</p>
                        {NAV_ITEMS.map(item => (
                            <button
                                key={item.id}
                                className={`${interviewStyles.interviewNavItemStyle} ${activeNav === item.id ? interviewStyles.interviewNavItemActiveStyle : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'}`}
                                onClick={() => setActiveNav(item.id)}
                            >
                                <span className='flex items-center text-current'>{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </div>
                </nav>

                <div className={interviewStyles.interviewDividerStyle} />

                <main className={interviewStyles.interviewContentStyle}>
                    {activeNav === 'technical' && (
                        <section>
                            <div className={interviewStyles.contentHeaderStyle}>
                                <h2 className={interviewStyles.contentHeaderH2Style}>Technical Questions</h2>
                                <span className={interviewStyles.contentHeaderCountStyle}>{report.technicalQuestions.length} questions</span>
                            </div>
                            <div className={interviewStyles.qListStyle}>
                                {report.technicalQuestions.map((q,i) => <QuestionCard key={i} item={q} index={i} />)}
                            </div>
                        </section>
                    )}

                    {activeNav === 'behavioral' && (
                        <section>
                            <div className={interviewStyles.contentHeaderStyle}>
                                <h2 className={interviewStyles.contentHeaderH2Style}>Behavioral Questions</h2>
                                <span className={interviewStyles.contentHeaderCountStyle}>{report.behavioralQuestions.length} questions</span>
                            </div>
                            <div className={interviewStyles.qListStyle}>
                                {report.behavioralQuestions.map((q,i) => <QuestionCard key={i} item={q} index={i} />)}
                            </div>
                        </section>
                    )}

                    {activeNav === 'roadmap' && (
                        <section>
                            <div className={interviewStyles.contentHeaderStyle}>
                                <h2 className={interviewStyles.contentHeaderH2Style}>Preparation Road Map</h2>
                                <span className={interviewStyles.contentHeaderCountStyle}>{report.preparationPlan.length}-day plan</span>
                            </div>
                            <div className={interviewStyles.roadmapListStyle}>
                                <div className='absolute left-7 top-0 bottom-0 w-[2px] rounded-full bg-gradient-to-b from-pink-500 to-pink-500/10' />
                                <div className='flex flex-col gap-0'>
                                    {report.preparationPlan.map(day => <RoadMapDay key={day.day} day={day} />)}
                                </div>
                            </div>
                        </section>
                    )}
                </main>

                <div className={interviewStyles.interviewDividerStyle} />

                <aside className={interviewStyles.interviewSidebarStyle}>
                    <div className='flex flex-col items-center gap-3'>
                        <p className={interviewStyles.matchScoreLabelStyle}>Match Score</p>
                        <div className={`${interviewStyles.matchScoreRingStyle} ${scoreColor}`}>
                            <span className={interviewStyles.matchScoreValueStyle}>{report.matchScore}</span>
                            <span className={interviewStyles.matchScorePctStyle}>%</span>
                        </div>
                        <p className={interviewStyles.matchScoreSubStyle}>Strong match for this role</p>
                    </div>

                    <div className={interviewStyles.sidebarDividerStyle} />

                    <div className={interviewStyles.skillGapsStyle}>
                        <p className={interviewStyles.skillGapsLabelStyle}>Skill Gaps</p>
                        <div className={interviewStyles.skillGapsListStyle}>
                            {report.skillGaps.map((gap, i) => (
                                <span key={i} className={`${interviewStyles.skillTagStyle} ${gap.severity === 'high' ? interviewStyles.skillTagHighStyle : gap.severity === 'medium' ? interviewStyles.skillTagMediumStyle : interviewStyles.skillTagLowStyle}`}>
                                    {gap.skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    )
}

export default Interview
