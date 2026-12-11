import {generateInterviewReport, getInterviewReportById} from '../services/interview.api'
import { useContext } from 'react'
import { InterviewContext } from '../interview.context.jsx'


export const useInterview = ()=>{

    const context = useContext(InterviewContext)

    if(!context){
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const {loading, setLoading, report, setReport} = context

    const generateReport = async ({jobDescription, selfDescription, resumeFile}) =>{
        setLoading(true)
        let response = null
        try{
             response = await generateInterviewReport({jobDescription, selfDescription, resumeFile})
            setReport(response.interviewReport)
        } catch(err){
            console.log(err)
        } finally{
            setLoading(false)
        }
        return response.interviewReport
    }

    const getReportById = async (interviewId) =>{
        setLoading(true)
        let response = null
        try{
             response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch(err){
            console.log(err)
        } finally{
            setLoading(false)
        }
        return response.interviewReport
    }

    return {loading, report, generateReport, getReportById}
}