import bcrypt from "bcryptjs";
import type {SignupInput} from "../validator/auth.validator.js"
import User from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";

export const hashPassword = async(password : string)=>{
        const hash = await bcrypt.hash(password , 10)
        return hash
        
}



export const signupService = async(input :SignupInput )=>{

    const user = await User.exists({email:input.email})

    if(user){
        throw new ApiError(409 ,"User already exists" )
    }

    // hash the password
    const hashPass = await hashPassword(input.password)

    const newUser = await User.create({
        name : input.name, 
        email : input.email, 
        passwordHash : hashPass
    });

    console.log(newUser) 

    return {
        id : newUser.id,
        name: newUser.name, 
        email : newUser.email
    }


    
}
