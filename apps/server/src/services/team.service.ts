import Team from "../models/team.model.js";
import mongoose from "mongoose";
import User from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import envConfig from "../config/env.config.js";
import crypto from "node:crypto";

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


export const createTeamInviteLinkService = async({teamId , userId} : {teamId : string , userId : string})=>{

    const team = await Team.findOne({_id: teamId})

    if(!team){
        throw new ApiError(404 , "Team not found")
    }

    if(team.creatorId.toString() !== userId){
        throw new ApiError(403 , "You are not authorized to create invite link for this team")
    }

   const inviteCode = crypto.randomBytes(16).toString("hex");
   const inviteCodeExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days from now

    team.inviteCode = inviteCode;
    team.inviteCodeExpiresAt = inviteCodeExpiresAt;

    await team.save();

    const inviteLink = `${envConfig.CLIENT_URL}/invite/${inviteCode}`;
    return inviteLink


}


export const getTeamInviteLinkDataService = async({inviteCode} : {inviteCode : string })=>{

    if(!inviteCode ){
        throw new ApiError(400 , "Invite code is required")
    }
    
    const team = await Team.findOne({inviteCode : inviteCode})

    if(!team){
        throw new ApiError(404 , "Team not found")
    }

   
    return team.teamName


}

export const joinTeamService = async({inviteCode , userId}: {inviteCode: string, userId: string})=>{

    const user = await User.findOne({_id :  userId})

    if(!user){
        throw new ApiError(401 , "Unauthorized access")
    }

    const team = await Team.findOne({inviteCode: inviteCode})

    if(!team){
        throw new ApiError(404 , "Invalid team code ")
    }

    

    const isInTeam = await Team.exists({ teamMembers: userId });

    if (isInTeam) {
    throw new ApiError(409, "You are already in a team");
    }

    team.teamMembers.push(new mongoose.Types.ObjectId(userId))
    await team.save()

    return { teamId: team.id, teamName: team.teamName };

        

}
