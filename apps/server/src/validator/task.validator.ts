import z from "zod";

export const createTaskSchema = z.object({
  title: z.string().trim().min(2).max(100),
  description: z.string().trim().max(200).optional(),
  assignedTo: z.string().optional(),
  status: z.enum(["todo", "in_progress", "done"]).default("todo"),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  dueDate: z.coerce.date().optional(),
});

// query filters for GET /projects/:projectId
export const getAllTasksSchema = z.object({
  status: z.enum(["todo", "in_progress", "done"]).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  assignedTo: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid user id").optional(),
});
