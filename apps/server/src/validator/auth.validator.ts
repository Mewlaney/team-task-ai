import{z} from "zod";

export const signupSchema = z.object({
    
    name : z.string().trim().min(3 , "Name is required and no less than 3 ").max(20 , "Exceeded word limit"),
    email : z.email("Invalid email address"),
    password : z.string().min(8 , "Password must be at least 8 characters").max(72, "Password is too long"),
})

export const loginSchema = z.object({
    email : z.email("Invalid email address"),
    password : z.string().min(8 , "Password must be at least 8 characters").max(72, "Password is too long"),
})

export type SignupInput = z.infer<typeof signupSchema>
export type loginInput = z.infer<typeof loginSchema>


