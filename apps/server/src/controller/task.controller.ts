import { Request, Response } from "express";
import { createTaskSchema } from "../validator/task.validator.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { createTaskService } from "../services/task.service.js";

// POST   /projects/:projectId/tasks        members
export const createTaskController = async(req : Request<{projectId : string}> , res : Response)=>{

    const input = createTaskSchema.safeParse(req.body)
    if(!input.success) throw new ApiError(400, "Invalid input", input.error.issues)

    const userId = req.userId
    const projectId = req.params.projectId

    if (!userId) throw new ApiError(401 , "User must login first")

    const task = await createTaskService({...input.data , projectId , userId})

    res.status(201).json(new ApiResponse(task , "task created successfully"))

}
