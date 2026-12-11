import { Router } from "express";
import * as authController from '../controllers/auth.controller.js'
import authMiddleware from '../middlewares/auth.middleware.js'

const authRouter = Router()

authRouter.post("/register", authController.registerUser)

authRouter.post("/login", authController.login)

authRouter.get("/logout", authController.logOut)

authRouter.get("/get-me", authMiddleware.authUser, authController.getMe)

export default authRouter