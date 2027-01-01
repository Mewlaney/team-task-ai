import express from "express";
import checkUser from "../middlewares/auth.middleware.js";
import { createTaskController } from "../controller/task.controller.js";

const taskRouter = express.Router();


// tasks
taskRouter.post("/:projectId", checkUser , createTaskController)




export default taskRouter;