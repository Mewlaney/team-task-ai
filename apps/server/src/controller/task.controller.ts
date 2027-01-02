import { Request, Response } from "express";
import { createTaskSchema, getAllTasksSchema, updateTaskSchema } from "../validator/task.validator.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { createTaskService, deleteTaskService, getAllTasksService, updateTaskService } from "../services/task.service.js";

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

// GET    /projects/:projectId/tasks        members
export const getAllTasksController = async(req : Request<{projectId : string}> , res : Response)=>{

    const input = getAllTasksSchema.safeParse(req.query)
    if(!input.success) throw new ApiError(400, "Invalid input", input.error.issues)

    const userId = req.userId
    const projectId = req.params.projectId

    if (!userId) throw new ApiError(401 , "User must login first")

    const tasks = await getAllTasksService({projectId , userId , filters : input.data})

    res.status(200).json(new ApiResponse(tasks , "tasks fetched successfully"))

}

// PATCH  /tasks/:taskId                    task creator, assignee, team owner
export const updateTaskController = async(req : Request<{taskId : string}> , res : Response)=>{

    const input = updateTaskSchema.safeParse(req.body)
    if(!input.success) throw new ApiError(400, "Invalid input", input.error.issues)

    const userId = req.userId
    const taskId = req.params.taskId

    if (!userId) throw new ApiError(401 , "User must login first")

    const task = await updateTaskService({taskId , userId , updates : input.data})

    res.status(200).json(new ApiResponse(task , "task updated successfully"))

}

// DELETE /tasks/:taskId                    task creator, team owner
export const deleteTaskController = async(req : Request<{taskId : string}> , res : Response)=>{

    const userId = req.userId
    const taskId = req.params.taskId

    if (!userId) throw new ApiError(401 , "User must login first")

    await deleteTaskService({taskId , userId})

    res.status(200).json(new ApiResponse(null , "task deleted successfully"))

}
