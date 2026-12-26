import { signupService } from "../services/auth.service.js"
import { ApiError } from "../utils/ApiError.js"
import type { Request , Response } from "express"
import { signupSchema } from "../validator/auth.validator.js"
import { ApiResponse } from "../utils/ApiResponse.js"

export const signupController = async(req:Request , res:Response)=>{

    const input =  signupSchema.safeParse(req.body)

    if(!input.success){
        throw new ApiError(400 ,"Invalid input", input.error.issues)
         
    }

     
    const user = await signupService(input.data)

    res.status(201).json(new ApiResponse(user, "Account created"));
    




}


