import express from "express"
import checkUser from "../middlewares/auth.middleware.js"
import { createProjectController, getAllProjectsController } from "../controller/project.controller.js"




const projectRouter = express.Router()


projectRouter.post("/:teamId", checkUser , createProjectController)
projectRouter.get("/:teamId", checkUser , getAllProjectsController)

export default projectRouter