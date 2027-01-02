import { z } from "zod";
import { createTaskSchema, getAllTasksSchema } from "../validator/task.validator.js";
import Task from "../models/task.model.js";
import Project from "../models/project.model.js";
import Team from "../models/team.model.js";
import { ApiError } from "../utils/ApiError.js";

type CreateTaskParams = z.infer<typeof createTaskSchema> & {
    projectId : string
    userId : string
}

// POST   /projects/:projectId/tasks        
export const createTaskService = async({projectId , userId , title , description , assignedTo , status , priority , dueDate} : CreateTaskParams)=>{

    const project = await Project.findOne({_id : projectId})

    if(!project) throw new ApiError(404 , "Project not found")

    const team = await Team.findOne({_id : project.teamId , teamMembers : userId})

    if(!team) throw new ApiError(403 , "You are not in this team")

    // a task can only be assigned to someone in the same team
    if(assignedTo && !team.teamMembers.some((memberId)=> String(memberId) === assignedTo)){
        throw new ApiError(400 , "Assigned user is not in this team")
    }

    const task = await Task.create({
        title ,
        description ,
        projectId ,
        createdBy : userId ,
        assignedTo ,
        status ,
        priority ,
        dueDate
    })

    return task

}

type GetAllTasksParams = {
    projectId : string
    userId : string
    filters : z.infer<typeof getAllTasksSchema>
}

// GET    /projects/:projectId/tasks        members
export const getAllTasksService = async({projectId , userId , filters} : GetAllTasksParams)=>{

    const project = await Project.findOne({_id : projectId})

    if(!project) throw new ApiError(404 , "Project not found")

    const isMember = await Team.exists({_id : project.teamId , teamMembers : userId})

    if(!isMember) throw new ApiError(403 , "You are not in this team")

    // newest tasks first
    const tasks = await Task.find({...filters , projectId}).sort({createdAt : -1})

    return tasks

}
