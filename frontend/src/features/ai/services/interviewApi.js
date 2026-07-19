import { api, getErrorMessage } from '../../lib/api'

/**
 * @description Service to generate interview report based on user self description, resume and job description.
 */
export const generateInterviewReport = async ({ jobDescription, selfDescription, resumeFile }) => {
    try {
        if (!jobDescription?.trim()) {
            throw new Error('Job description is required')
        }
        if (!selfDescription?.trim() && !resumeFile) {
            throw new Error('Please provide either a resume or a self-description')
        }

        const formData = new FormData()
        formData.append("jobDescription", jobDescription)
        formData.append("selfDescription", selfDescription)
        if (resumeFile) {
            formData.append("resume", resumeFile)
        }

        const response = await api.post("/api/interview/", formData, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })

        return response.data
    } catch (err) {
        const message = getErrorMessage(err)
        console.error('Generate interview report error:', err)
        throw new Error(message)
    }
}

/**
 * @description Service to get interview report by interviewId.
 */
export const getInterviewReportById = async (interviewId) => {
    try {
        if (!interviewId) {
            throw new Error('Interview ID is required')
        }

        const response = await api.get(`/api/interview/report/${interviewId}`)
        return response.data
    } catch (err) {
        const message = getErrorMessage(err)
        console.error('Get interview report error:', err)
        throw new Error(message)
    }
}

/**
 * @description Service to get all interview reports of logged in user.
 */
export const getAllInterviewReports = async () => {
    try {
        const response = await api.get("/api/interview/")
        return response.data
    } catch (err) {
        const message = getErrorMessage(err)
        console.error('Get all reports error:', err)
        throw new Error(message)
    }
}

/**
 * @description Service to generate resume pdf based on user self description, resume content and job description.
 */
export const generateResumePdf = async ({ interviewReportId }) => {
    try {
        if (!interviewReportId) {
            throw new Error('Interview Report ID is required')
        }

        const response = await api.post(`/api/interview/resume/pdf/${interviewReportId}`, null, {
            responseType: "blob"
        })

        return response.data
    } catch (err) {
        const message = getErrorMessage(err)
        console.error('Generate resume PDF error:', err)
        throw new Error(message)
    }
}