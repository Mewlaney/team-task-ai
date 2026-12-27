import Team from "../models/team.model.js";
import mongoose from "mongoose";
import User from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";

export const createTeamService = async({teamName , userId} : {teamName : string , userId : string})=>{

    // check if the user exists
     const user = await User.findOne({_id :userId })

     if(!user){
        throw new ApiError(401 , "Unauthorized access")

     }

    // check if this user is already a team creator or member

    const isInTeam = await Team.exists({teamMembers : userId})

    if(isInTeam){
        throw new ApiError(409 , "You had already created a team")
    }

    const newTeam  =  await Team.create({
        teamName : teamName, 
        creatorId : userId, 
        teamMembers : [userId]
    })

    

    return newTeam

}


export const getTeamsService = async({userId} : {userId : string})=>{

    const team = await Team.findOne({teamMembers : userId})
    return team

}


