import express from "express"
import checkUser from "../middlewares/auth.middleware.js"
import { createProjectController, deleteProjectController, getAllProjectsController, updateProjectController } from "../controller/project.controller.js"
import { createTaskController } from "../controller/task.controller.js"




const projectRouter = express.Router()


projectRouter.post("/:teamId", checkUser , createProjectController)
projectRouter.get("/:teamId", checkUser , getAllProjectsController)
projectRouter.patch("/:projectId", checkUser , updateProjectController)
projectRouter.delete("/:projectId", checkUser , deleteProjectController)


export default projectRouter