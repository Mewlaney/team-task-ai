import express from "express"
import { getMeController, loginController, signupController, logoutController } from "../controller/auth.controller.js"
import checkUser from "../middlewares/auth.middleware.js"

const authRouter = express.Router()


authRouter.post("/signup" , signupController)
authRouter.post("/login", loginController)
authRouter.get("/me", checkUser, getMeController)
authRouter.post("/logout", logoutController)

export default authRouter
