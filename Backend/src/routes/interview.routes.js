import express from "express";
import authMiddleware from '../middlewares/auth.middleware.js'
import interviewController from "../controllers/interview.controller.js";
import upload from "../middlewares/file.middleware.js";


const interviewRouter = express.Router()


/**
 * POST /api/interview
 * genrate new interview report on the basis of user self description resume pdf and job description
 * @access private
 */
interviewRouter.post("/",authMiddleware.authUser, upload.single("resume"), interviewController.generateInterviewReportController)


/**
 * GET /api/interview/report/:interviewId
 * get interview report by interviewId
 * @access private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController)

export default interviewRouter