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

// body for PATCH /tasks/:taskId, send only the fields you want to change
// null removes the assignee or the due date
export const updateTaskSchema = z.object({
  title: z.string().trim().min(2).max(100).optional(),
  description: z.string().trim().max(200).optional(),
  assignedTo: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid user id").nullable().optional(),
  status: z.enum(["todo", "in_progress", "done"]).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  dueDate: z.coerce.date().nullable().optional(),
}).refine((data) => Object.keys(data).length > 0, "Send at least one field to update");
