import { getAllInterviewReports, generateInterviewReport, getInterviewReportById } from "../services/interviewApi"
import { useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router"


const getErrorMessage = (err, fallback) => (
    err.response?.data?.message ||
    err.response?.data?.error ||
    (err.request && !err.response
        ? 'Unable to reach the server. Please check your connection and try again.'
        : fallback)
)

export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports, error, setError } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        setError(null)
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (err) {
            console.error('Generate report error:', err)
            const message = getErrorMessage(err, 'Failed to generate your interview report. Please try again.')
            setError(message)
            throw new Error(message)
        } finally {
            setLoading(false)
        }
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        setError(null)
        try {
            const response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (err) {
            console.error('Get report error:', err)
            const message = getErrorMessage(err, 'Failed to load this interview report. Please try again.')
            setError(message)
            throw new Error(message)
        } finally {
            setLoading(false)
        }
    }

    const getReports = async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports)
            return response.interviewReports
        } catch (err) {
            console.error('Get reports error:', err)
            const message = getErrorMessage(err, 'Failed to load your interview reports. Please try again.')
            setError(message)
            throw new Error(message)
        } finally {
            setLoading(false)
        }
    }


    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId).catch(() => {})
        } else {
            getReports().catch(() => {})
        }
    }, [ interviewId ])

    return { loading, report, reports, error, setError, generateReport, getReportById, getReports }

}