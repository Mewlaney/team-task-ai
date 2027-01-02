import express from "express";
import checkUser from "../middlewares/auth.middleware.js";
import { createTaskController, getAllTasksController } from "../controller/task.controller.js";

const taskRouter = express.Router();


// tasks
taskRouter.post("/:projectId", checkUser , createTaskController)
taskRouter.get("/:projectId", checkUser , getAllTasksController)




export default taskRouter;