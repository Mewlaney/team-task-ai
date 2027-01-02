import express from "express";
import checkUser from "../middlewares/auth.middleware.js";
import { createTaskController, getAllTasksController, updateTaskController } from "../controller/task.controller.js";

const taskRouter = express.Router();


// tasks
taskRouter.post("/:projectId", checkUser , createTaskController)
taskRouter.get("/:projectId", checkUser , getAllTasksController)
taskRouter.patch("/:taskId", checkUser , updateTaskController)




export default taskRouter;