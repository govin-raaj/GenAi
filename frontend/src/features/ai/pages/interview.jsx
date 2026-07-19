import React, { useState, useEffect } from 'react'
import { useInterview } from '../hooks/useInterview'
import { useNavigate, useParams } from 'react-router'
import Loader from '../../../components/Loader'
import {
  interviewPageStyle,
  interviewLayoutStyle,
  interviewNavStyle,
  interviewNavLabelStyle,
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
    const { report, getReportById, loading, getResumePdf } = useInterview()
    const { interviewId } = useParams()

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        }
    }, [ interviewId ])

    if (loading || !report) {
        return <Loader label='Loading your interview plan...' />
    }

    const scoreColor = report.matchScore >= 80 ? 'border-emerald-400 text-emerald-400' : report.matchScore >= 60 ? 'border-amber-400 text-amber-400' : 'border-rose-400 text-rose-400'

    return (
        <div className={interviewPageStyle}>
            <div className={interviewLayoutStyle}>
                <nav className={interviewNavStyle}>
                    <div className='space-y-3'>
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
                    <button
                        onClick={() => { getResumePdf(interviewId) }}
                        className='inline-flex items-center justify-center rounded-2xl bg-pink-500 px-4 py-3 text-sm font-semibold text-white transition duration-150 hover:bg-pink-400'
                    >
                        <svg height='0.8rem' className='mr-2' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'><path d='M10.6144 17.7956 11.492 15.7854C12.2731 13.9966 13.6789 12.5726 15.4325 11.7942L17.8482 10.7219C18.6162 10.381 18.6162 9.26368 17.8482 8.92277L15.5079 7.88394C13.7092 7.08552 12.2782 5.60881 11.5105 3.75894L10.6215 1.61673C10.2916.821765 9.19319.821767 8.8633 1.61673L7.97427 3.75892C7.20657 5.60881 5.77553 7.08552 3.97685 7.88394L1.63658 8.92277C.868537 9.26368.868536 10.381 1.63658 10.7219L4.0523 11.7942C5.80589 12.5726 7.21171 13.9966 7.99275 15.7854L8.8704 17.7956C9.20776 18.5682 10.277 18.5682 10.6144 17.7956ZM19.4014 22.6899 19.6482 22.1242C20.0882 21.1156 20.8807 20.3125 21.8695 19.8732L22.6299 19.5353C23.0412 19.3526 23.0412 18.7549 22.6299 18.5722L21.9121 18.2532C20.8978 17.8026 20.0911 16.9698 19.6586 15.9269L19.4052 15.3156C19.2285 14.8896 18.6395 14.8896 18.4628 15.3156L18.2094 15.9269C17.777 16.9698 16.9703 17.8026 15.956 18.2532L15.2381 18.5722C14.8269 18.7549 14.8269 19.3526 15.2381 19.5353L15.9985 19.8732C16.9874 20.3125 17.7798 21.1156 18.2198 22.1242L18.4667 22.6899C18.6473 23.104 19.2207 23.104 19.4014 22.6899Z'></path></svg>
                        Download Resume
                    </button>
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
