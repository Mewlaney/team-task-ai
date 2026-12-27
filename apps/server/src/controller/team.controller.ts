import { Request, Response } from "express";
import { createTeamSchema } from "../validator/team.validator.js";
import { ApiError } from "../utils/ApiError.js";
import { createTeamService, getTeamsService } from "../services/team.service.js";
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
