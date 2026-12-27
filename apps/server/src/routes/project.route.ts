import express from "express"
import checkUser from "../middlewares/auth.middleware.js"
import { createProjectController, getAllProjectsController, updateProjectController } from "../controller/project.controller.js"




const projectRouter = express.Router()


projectRouter.post("/:teamId", checkUser , createProjectController)
projectRouter.get("/:teamId", checkUser , getAllProjectsController)
projectRouter.patch("/:projectId", checkUser , updateProjectController)
export default projectRouter