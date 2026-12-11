import 'dotenv/config'
import { GoogleGenAI } from '@google/genai'
import { z } from 'zod'
import { zodToJsonSchema } from 'zod-to-json-schema'

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})

const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job description"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical questions that can be asked in the interview"),
        intention: z.string().describe("The intention of the interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The behavioral questions that can be asked in the interview"),
        intention: z.string().describe("The intention of the interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("the skill which the candidate is lacking"),
        severity: z.enum(["low", "medium", "high"]).describe("The severity of this skill gap, i.e. how important is it for the candidate to have this skill, and how much it will affect their performance in the job")
    })).describe("List of skill gaps in the candidate's profile along with their severity"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan"),
        focus: z.string().describe("The focus of this day in the preparation plan, i.e. what the candidate should focus on this day"),
        tasks: z.array(z.string()).describe("The tasks to be completed on this day")
    })).describe("A day-wise preparation plan for the candidate to prepare for the interview, with focus areas and tasks to be completed each day"),
    title: z.string().describe("The tittle of the job for which the interview report is generated"),
})

// CHANGED: works on both Zod 4 (built-in converter) and Zod 3 (zod-to-json-schema)
const jsonSchema = typeof z.toJSONSchema === 'function'
    ? z.toJSONSchema(interviewReportSchema)
    : zodToJsonSchema(interviewReportSchema)

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {

    const prompt = `Return JSON with exactly these top-level keys: matchScore, technicalQuestions, behavioralQuestions, skillGaps, preparationPlan.
technicalQuestions and behavioralQuestions are arrays of { question, intention, answer }.
skillGaps is an array of { skill, severity } where severity is "low", "medium" or "high".
preparationPlan is an array of { day, focus, tasks }, where tasks is an array of strings.
Create a practical 7-day preparation plan. Do not invent experience that is not in the resume.
    Resume: ${resume}
    Self Description: ${selfDescription}
    Job Description: ${jobDescription}`

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseJsonSchema: jsonSchema,   // CHANGED: was responseSchema
            temperature: 0.2,                 // ADDED: steadier JSON
            maxOutputTokens: 8192             // ADDED: avoids cut-off output
        }
    })

    console.log("finishReason:", response.candidates?.[0]?.finishReason) // ADDED: debugging

    // CHANGED: validate so bad output throws here instead of crashing Mongoose
    return interviewReportSchema.parse(JSON.parse(response.text))
}


export default generateInterviewReport