import {z} from "zod";

export const createTeamSchema = z.object({
    teamName: z.string().trim().min(3).max(20)
   
})


export type TeamInput = z.infer<typeof createTeamSchema>