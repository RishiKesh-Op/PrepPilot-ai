import {PDFParse} from 'pdf-parse'
import generateInterviewReport from '../services/ai.service.js'
import interviewReportModel from '../models/interviewReport.model.js'


async function generateInterviewReportController(req, res) {

    
try {
    const resumeContent = await new PDFParse({ data: req.file.buffer }).getText()
    const {selfDescription, jobDescription} = req.body

    const interviewReportByAI = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportByAI
    })

    res.status(201).json({
        message:"Interview report generated successfully",
        interviewReport
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Failed to generate interview report" })
  }

}

async function getInterviewReportByIdController(req, res) {
    const {interviewId} = req.params

    const interviewReport = await interviewReportModel.findOne({_id: interviewId, user: req.user.id})

    if(!interviewReport){
        return res.status(404).json({
            message:"Interview report not found"
        })
    }

    res.status(200).json({
        message:"Interview report fetched successfully",
        interviewReport
    })

}

export default {generateInterviewReportController, getInterviewReportByIdController}