import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf } from "../services/interviewApi"
import { useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router"
import { useError } from "../../auth/error.context"

export const useInterview = () => {
    const context = useContext(InterviewContext)
    const { showError, clearError } = useError()
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        clearError()
        let response = null
        try {
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
            showError('Interview plan generated successfully!', 'success', 3000)
        } catch (error) {
            showError(error.message || 'Failed to generate interview plan', 'error')
            console.error('Generate report error:', error)
        } finally {
            setLoading(false)
        }

        return response?.interviewReport || null
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        clearError()
        let response = null
        try {
            response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch (error) {
            showError(error.message || 'Failed to load interview plan', 'error')
            console.error('Get report by ID error:', error)
        } finally {
            setLoading(false)
        }
        return response?.interviewReport || null
    }

    const getReports = async () => {
        setLoading(true)
        clearError()
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(response.interviewReports || [])
        } catch (error) {
            showError(error.message || 'Failed to load interview plans', 'error')
            console.error('Get reports error:', error)
        } finally {
            setLoading(false)
        }

        return response?.interviewReports || []
    }

    const getResumePdf = async (interviewReportId) => {
        setLoading(true)
        clearError()
        try {
            const response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([response], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            link.remove()
            window.URL.revokeObjectURL(url)
            showError('Resume PDF downloaded successfully!', 'success', 3000)
        } catch (error) {
            showError(error.message || 'Failed to download resume PDF', 'error')
            console.error('Generate PDF error:', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [interviewId])

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf }
}