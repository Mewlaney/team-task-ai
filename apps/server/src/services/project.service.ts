import mongoose from "mongoose"
import Team from "../models/team.model.js"
import User from "../models/user.model.js"
import { ApiError } from "../utils/ApiError.js"
import Project from "../models/project.model.js"
import Task from "../models/task.model.js"






export const createProjectService = async({name , description, creatorId , teamId} : {name : string , description? : string , creatorId : string , teamId : string} )=>{


    const user = await User.findOne({_id : creatorId})
    
    if(!user ){
        throw new ApiError(401 , "please login first ")
    }

    const team = await Team.findOne({_id : teamId})

    if(!team ){
        throw new ApiError(404 , "Team not found ")
    }

    const isTeamOwner = String(team.creatorId) === creatorId

    if(!isTeamOwner){
         throw new ApiError(403, "Only the team owner can create projects")
    }

    const project = await Project.create({
     name ,
      description,
      creatorId , 
      teamId

    })

    if(!project)  throw new ApiError(500, "cannot create project")

    return project
    



}

export const getAllProjectsService = async({userId , teamId}: {userId : string , teamId : string})=>{

    const isMember = await Team.exists({ _id: teamId, teamMembers: userId });

     if (!isMember) {
    throw new ApiError(403, "You are not in this team");
  }

    const projects = await  Project.find({ teamId})
   

    if (!projects) {
  throw new ApiError(404, "Project not found");
}
    return projects

}

// PATCH  /projects/:projectId              owner

export const updateProjectService = async({userId , projectId , name , description}: {userId : string , projectId : string , name?:string, description?:string})=>{

    const project = await Project.findOne({_id : projectId}) 

    if(!project) throw new ApiError(404, "project not found");

    const isOwner = String(project.creatorId) === userId

    if(!isOwner) throw new ApiError(403, "you cannot update this project");

    project.name = name ? name : project.name
    project.description = description ?  description: project.description

    await project.save()

    return project




}

// DELETE /projects/:projectId              owner
export const deleteProjectService = async({userId , projectId }: {userId : string , projectId : string})=>{


 const project = await Project.findOne({ _id: projectId });

  if (!project) throw new ApiError(404, "Project not found");

  if (String(project.creatorId) !== userId) {
    throw new ApiError(403, "You cannot delete this project");
  }

  // delete the tasks of this project too
  await Task.deleteMany({ projectId });
  await project.deleteOne();


}





