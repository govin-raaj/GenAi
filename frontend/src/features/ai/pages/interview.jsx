import React, { useState } from 'react'
import { useInterview } from '../hooks/useInterview'
import { useNavigate } from 'react-router'
import Loader from '../../../components/Loader'
import {
  interviewPageStyle,
  interviewLayoutStyle,
  interviewNavStyle,
  interviewNavLabelStyle,
  backButtonStyle,
  interviewNavItemStyle,
  interviewNavItemActiveStyle,
  interviewDividerStyle,
  interviewContentStyle,
  contentHeaderStyle,
  contentHeaderH2Style,
  contentHeaderCountStyle,
  qListStyle,
  qCardStyle,
  qCardHeaderStyle,
  qCardIndexStyle,
  qCardQuestionStyle,
  qCardChevronStyle,
  qCardBodyStyle,
  qCardSectionStyle,
  qCardSectionPStyle,
  qCardTagStyle,
  qCardTagIntentionStyle,
  qCardTagAnswerStyle,
  roadmapListStyle,
  roadmapDayStyle,
  roadmapBadgeStyle,
  roadmapFocusStyle,
  roadmapTasksStyle,
  roadmapTaskLiStyle,
  roadmapBulletStyle,
  interviewSidebarStyle,
  sidebarDividerStyle,
  matchScoreStyle,
  matchScoreLabelStyle,
  matchScoreRingStyle,
  matchScoreValueStyle,
  matchScorePctStyle,
  matchScoreSubStyle,
  skillGapsStyle,
  skillGapsLabelStyle,
  skillGapsListStyle,
  skillTagStyle,
  skillTagHighStyle,
  skillTagMediumStyle,
  skillTagLowStyle,
} from '../../../styles/interviewStyles'

const NAV_ITEMS = [
    { id: 'technical', label: 'Technical Questions', icon: (<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><polyline points='16 18 22 12 16 6' /><polyline points='8 6 2 12 8 18' /></svg>) },
    { id: 'behavioral', label: 'Behavioral Questions', icon: (<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' /></svg>) },
    { id: 'roadmap', label: 'Road Map', icon: (<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><polygon points='3 11 22 2 13 21 11 13 3 11' /></svg>) },
]

const QuestionCard = ({ item, index }) => {
    const [ open, setOpen ] = useState(false)
    return (
        <div className={qCardStyle}>
            <div className={qCardHeaderStyle} onClick={() => setOpen(o => !o)}>
                <span className={qCardIndexStyle}>Q{index + 1}</span>
                <p className={qCardQuestionStyle}>{item.question}</p>
                <span className={`${qCardChevronStyle} ${open ? 'rotate-180 text-pink-500' : ''}`}>
                    <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><polyline points='6 9 12 15 18 9' /></svg>
                </span>
            </div>
            {open && (
                <div className={qCardBodyStyle}>
                    <div className={qCardSectionStyle}>
                        <span className={`${qCardTagStyle} ${qCardTagIntentionStyle}`}>Intention</span>
                        <p className={qCardSectionPStyle}>{item.intention}</p>
                    </div>
                    <div className={qCardSectionStyle}>
                        <span className={`${qCardTagStyle} ${qCardTagAnswerStyle}`}>Model Answer</span>
                        <p className={qCardSectionPStyle}>{item.answer}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

const RoadMapDay = ({ day }) => (
    <div className={roadmapDayStyle}>
        <div className='absolute left-[21px] top-5 w-3.5 h-3.5 rounded-full bg-[#161b22] border-2 border-pink-500'></div>
        <div className='flex items-center gap-3'>
            <span className={roadmapBadgeStyle}>Day {day.day}</span>
            <h3 className={roadmapFocusStyle}>{day.focus}</h3>
        </div>
        <ul className={roadmapTasksStyle}>
            {day.tasks.map((task, i) => (
                <li key={i} className={roadmapTaskLiStyle}>
                    <span className={roadmapBulletStyle} />
                    {task}
                </li>
            ))}
        </ul>
    </div>
)

const Interview = () => {
    const [ activeNav, setActiveNav ] = useState('technical')
    const { report, loading, error } = useInterview()
    const navigate = useNavigate()

    const handleBack = () => {
        if (window.history) {
            navigate(history.back())
        } else {
            navigate('/')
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
                    <button type='button' onClick={handleBack} className={backButtonStyle}>
                        <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><line x1='19' y1='12' x2='5' y2='12' /><polyline points='12 19 5 12 12 5' /></svg>
                        Back
                    </button>
                </div>
            </main>
        )
    }

    const scoreColor = report.matchScore >= 80 ? 'border-emerald-400 text-emerald-400' : report.matchScore >= 60 ? 'border-amber-400 text-amber-400' : 'border-rose-400 text-rose-400'

    return (
        <div className={interviewPageStyle}>
            <div className={interviewLayoutStyle}>
                <nav className={interviewNavStyle}>
                    <div className='space-y-3'>
                        <button type='button' onClick={handleBack} className={backButtonStyle}>
                            <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><line x1='19' y1='12' x2='5' y2='12' /><polyline points='12 19 5 12 12 5' /></svg>
                            Back
                        </button>
                        <p className={interviewNavLabelStyle}>Sections</p>
                        {NAV_ITEMS.map(item => (
                            <button
                                key={item.id}
                                className={`${interviewNavItemStyle} ${activeNav === item.id ? interviewNavItemActiveStyle : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'}`}
                                onClick={() => setActiveNav(item.id)}
                            >
                                <span className='flex items-center text-current'>{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </div>
                </nav>

                <div className={interviewDividerStyle} />

                <main className={interviewContentStyle}>
                    {activeNav === 'technical' && (
                        <section>
                            <div className={contentHeaderStyle}>
                                <h2 className={contentHeaderH2Style}>Technical Questions</h2>
                                <span className={contentHeaderCountStyle}>{report.technicalQuestions.length} questions</span>
                            </div>
                            <div className={qListStyle}>
                                {report.technicalQuestions.map((q,i) => <QuestionCard key={i} item={q} index={i} />)}
                            </div>
                        </section>
                    )}

                    {activeNav === 'behavioral' && (
                        <section>
                            <div className={contentHeaderStyle}>
                                <h2 className={contentHeaderH2Style}>Behavioral Questions</h2>
                                <span className={contentHeaderCountStyle}>{report.behavioralQuestions.length} questions</span>
                            </div>
                            <div className={qListStyle}>
                                {report.behavioralQuestions.map((q,i) => <QuestionCard key={i} item={q} index={i} />)}
                            </div>
                        </section>
                    )}

                    {activeNav === 'roadmap' && (
                        <section>
                            <div className={contentHeaderStyle}>
                                <h2 className={contentHeaderH2Style}>Preparation Road Map</h2>
                                <span className={contentHeaderCountStyle}>{report.preparationPlan.length}-day plan</span>
                            </div>
                            <div className={roadmapListStyle}>
                                <div className='absolute left-7 top-0 bottom-0 w-[2px] rounded-full bg-gradient-to-b from-pink-500 to-pink-500/10' />
                                <div className='flex flex-col gap-0'>
                                    {report.preparationPlan.map(day => <RoadMapDay key={day.day} day={day} />)}
                                </div>
                            </div>
                        </section>
                    )}
                </main>

                <div className={interviewDividerStyle} />

                <aside className={interviewSidebarStyle}>
                    <div className='flex flex-col items-center gap-3'>
                        <p className={matchScoreLabelStyle}>Match Score</p>
                        <div className={`${matchScoreRingStyle} ${scoreColor}`}>
                            <span className={matchScoreValueStyle}>{report.matchScore}</span>
                            <span className={matchScorePctStyle}>%</span>
                        </div>
                        <p className={matchScoreSubStyle}>Strong match for this role</p>
                    </div>

                    <div className={sidebarDividerStyle} />

                    <div className={skillGapsStyle}>
                        <p className={skillGapsLabelStyle}>Skill Gaps</p>
                        <div className={skillGapsListStyle}>
                            {report.skillGaps.map((gap, i) => (
                                <span key={i} className={`${skillTagStyle} ${gap.severity === 'high' ? skillTagHighStyle : gap.severity === 'medium' ? skillTagMediumStyle : skillTagLowStyle}`}>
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
