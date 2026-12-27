import express from "express"
import checkUser from "../middlewares/auth.middleware.js"
import { createProjectController } from "../controller/project.controller.js"




const projectRouter = express.Router()


projectRouter.post("/:teamId", checkUser , createProjectController)


export default projectRouter