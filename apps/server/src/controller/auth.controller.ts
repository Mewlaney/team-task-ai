import { signupService, loginService, getUserService } from "../services/auth.service.js"
import { ApiError } from "../utils/ApiError.js"
import type { Request , Response } from "express"
import { signupSchema, loginSchema } from "../validator/auth.validator.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import envConfig from "../config/env.config.js"
import e from "express"

export const signupController = async(req:Request , res:Response)=>{

    const input =  signupSchema.safeParse(req.body)

    if(!input.success){
        throw new ApiError(400 ,"Invalid input", input.error.issues)
         
    }

     
    const user = await signupService(input.data)

    res.status(201).json(new ApiResponse(user, "Account created"));
    




}

export const loginController = async(req: Request , res: Response)=>{

    const input = loginSchema.safeParse(req.body)

    if(!input.success){
        throw new ApiError(400 ,"Invalid input", input.error.issues)
         
    }
     
    const response = await loginService(input.data)

      res.cookie("token" , response.token , {
        httpOnly : true,
        secure : envConfig.NODE_ENV === "production",
        sameSite : "strict",
        maxAge : 7 * 24 * 60 * 60 * 1000 // 7 days
      })    
    
 
    const user = {
        id : response.id,
        name: response.name, 
        email : response.email, 
    }
     res.status(201).json(new ApiResponse(user, "logged in success"));

}

export const getMeController = async(req: Request , res: Response)=>{
    console.log(req.userId)
    if(!req.userId){
        throw new ApiError(401, "Unauthorized: No user ID found");
    }
    const user = await getUserService(req.userId)

    res.status(200).json(new ApiResponse(user, "User fetched successfully"));

}

export const logoutController = async(req: Request , res: Response)=>{
    res.clearCookie("token", {
        httpOnly: true,
        secure: envConfig.NODE_ENV === "production",
        sameSite: "strict",
    });

    res.status(200).json(new ApiResponse(null, "Logged out successfully"));
}

