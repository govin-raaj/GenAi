const Groq = require("groq-sdk")
const { z } = require("zod")

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
})

const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job describe"),

    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),

    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),

    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum(["low", "medium", "high"]).describe("The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances")
    })).describe("List of skill gaps in the candidate's profile along with their severity"),

    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan, starting from 1"),
        focus: z.string().describe("The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."),
        tasks: z.array(z.string()).describe("List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.")
    })).describe("A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively"),

    title: z.string().describe("The title of the job for which the interview report is generated"),
})

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    const responseSchema = z.toJSONSchema(interviewReportSchema, { target: "draft-07" })

    const prompt = `
                    You are an expert technical recruiter.
                    Analyze the resume against the job description.
                    Return ONLY valid JSON.
                    The output must match this schema exactly:
                    ${JSON.stringify(responseSchema)}

                    Resume:
                    ${resume}

                    Self Description:
                    ${selfDescription}

                    Job Description:
                    ${jobDescription}
                    `;

    const completion = await groq.chat.completions.create({
        model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
        messages: [
            {
                role: "system",
                content: "You are an expert technical recruiter. Return only valid JSON and nothing else."
            },
            {
                role: "user",
                content: prompt
            }
        ],
        temperature: 0,
        response_format: { type: "json_object" }
    })

    const rawText = completion?.choices?.[0]?.message?.content?.trim() || ""
    const cleanedText = rawText
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/```$/i, "")
        .trim()

    let parsedResponse
    try {
        parsedResponse = JSON.parse(cleanedText)
    } catch (error) {
        console.error("Failed to parse Groq response as JSON", error)
        console.error(cleanedText)
        throw new Error("Groq response was not valid JSON")
    }

    const validationResult = interviewReportSchema.safeParse(parsedResponse)
    if (!validationResult.success) {
        console.error("Groq response did not match the required schema", validationResult.error.flatten())
        throw new Error("Groq response did not match the required schema")
    }

    return validationResult.data
}

module.exports = { generateInterviewReport }