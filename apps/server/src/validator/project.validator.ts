import {z} from "zod" ;



export const createProjectSchema =z.object({
    name : z.string().trim().min(3).max(40), 
    description : z.string().trim().max(40).optional()
})



export const updateProjectSchema =z.object({
    name : z.string().trim().max(40).optional(), 
    description : z.string().trim().max(40).optional()
})
