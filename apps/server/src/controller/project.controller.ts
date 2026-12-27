import { Request, Response } from "express";
import { createProjectSchema } from "../validator/project.validator.js";
import { ApiError } from "../utils/ApiError.js";
import { createProjectService, getAllProjectsService } from "../services/project.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";



export const createProjectController = async(req : Request<{teamId : string}> , res : Response)=>{

    const input = createProjectSchema.safeParse(req.body)
    if(!input.success) throw new ApiError(400, "Invalid input", input.error.issues)

    const userId = req.userId 
    const {name , description} = input.data
    const teamId = req.params.teamId

    if (!userId) throw new ApiError(401 , "User must login first")

    const project = await createProjectService({name , description,creatorId : userId , teamId })


    res.status(201).json(new ApiResponse(project , "project created successfully"))
    
   




}

export const getAllProjectsController = async(req : Request<{teamId : string}> , res : Response)=>{
    const userId = req.userId
    const teamId = req.params.teamId

     if (!userId) throw new ApiError(401 , "User must login first")
    
        const projects = await getAllProjectsService({userId , teamId})

       res.status(200).json(new ApiResponse(projects , "project fetched successfully"))
    

}