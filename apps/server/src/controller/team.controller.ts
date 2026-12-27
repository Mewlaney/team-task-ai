import { Request, Response } from "express";
import { createTeamSchema } from "../validator/team.validator.js";
import { ApiError } from "../utils/ApiError.js";
import { createTeamInviteLinkService, createTeamService, getTeamInviteLinkDataService, getTeamsService, joinTeamService } from "../services/team.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";



export const createTeamController = async(req : Request , res : Response)=>{

    const input = createTeamSchema.safeParse(req.body)
    const userId = req.userId

    if(!userId){
        throw new ApiError(401, "Unauthorized");

    }


    if(!input.success){
        throw new ApiError(400 ,"Invalid input", input.error.issues)
    }

    const team = await createTeamService({teamName : input.data.teamName , userId : userId})

    res.status(201).json(new ApiResponse(team, "Team created successfully"));


}


export const getTeamsController = async(req : Request , res : Response)=>{

    const userId = req.userId
    
    if(!userId)
        throw new ApiError(401, "Unauthorized");

    const team = await getTeamsService({userId : userId})

    res.status(200).json(new ApiResponse(team, "Team fetched successfully"));

}

export const createTeamInviteLinkController = async(req : Request<{ teamId: string }> , res : Response)=>{

    const userId = req.userId
    const teamId = req.params.teamId

    if(!userId)
        throw new ApiError(401, "Unauthorized");

    if(!teamId)
        throw new ApiError(400, "Team ID is required");

    const inviteLink = await createTeamInviteLinkService({teamId , userId})

    res.status(200).json(new ApiResponse({ inviteLink }, "Invite link created successfully"));
    
}


// this controller is used for the users who got came from the invite link and want to join the team(this data is sent to the frontend to show the team name and creator name)
export const getTeamInviteLinkDataController = async(req : Request<{ inviteCode: string }> , res : Response)=>{

   const inviteCode = req.params.inviteCode

   if(!inviteCode)
        throw new ApiError(400, "Invite code is required");

    const team = await getTeamInviteLinkDataService({inviteCode})
    

    res.status(200).json(new ApiResponse(team, "Team invite link data fetched successfully"));

}



export const joinTeamController = async(req : Request<{ inviteCode: string }> , res : Response)=>{

    const userId = req.userId
    const inviteCode = req.params.inviteCode

    if(!userId){ 
         const err =  new ApiError(401 , "Please Login or signup first ")
         throw err
    }

    const team = await joinTeamService({inviteCode , userId})

     res.status(200).json(new ApiResponse(team, "You successfully joined in the Team !! Bravo "));



}

