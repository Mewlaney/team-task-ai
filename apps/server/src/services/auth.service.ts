import bcrypt from "bcryptjs";
import type {SignupInput , loginInput} from "../validator/auth.validator.js"
import User from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import envConfig from "../config/env.config.js";
import jwt from "jsonwebtoken"

 const hashPassword = async(password : string)=>{
        const hash = await bcrypt.hash(password , 10)
        return hash
        
}

 const checkPassword = async({hash , password} : {hash : string , password : string})=>{

    const isMatch = bcrypt.compare(password , hash)
    return isMatch

 }

 const createJwt = async(id :string)=>{
  const token = await jwt.sign({id} , envConfig.JWT_SECRET , {expiresIn : "7d"})
  return token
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

export const loginService = async({email , password} : loginInput )=>{

    const user = await User.findOne({email}).select("+passwordHash");
 

    if(!user){
        throw new ApiError(404 , "User with this email don't exists")
    }

  

    const isPassCorrect = await checkPassword({hash : user.passwordHash , password})

    if(!isPassCorrect){
        throw new ApiError(401 , "Invalid password dude !!")
    }

    const token = await createJwt(user.id)


     return {
        id : user.id,
        name: user.name, 
        email : user.email, 
        token 
    }

}


export const getUserService = async(id : string)=>{

    const user = await User.findById(id).select("-passwordHash")
    if(!user){
        throw new ApiError(404 , "User not found")
    }

    return {
        id : user.id,
        name: user.name, 
        email : user.email
    }
}