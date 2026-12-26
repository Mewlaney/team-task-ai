import type { ErrorRequestHandler } from "express";
import  { ApiError } from "../utils/ApiError.js";
import { success } from "zod";

export const errorHandler : ErrorRequestHandler = (err , _req, res, _next )=>{
        const statusCode = err.statusCode ?? 500;
        
  if (statusCode >= 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    success : false , 
    message: statusCode >= 500 ? "Something went wrong" : err.message,
    errors: err instanceof ApiError ? err.errors : [],
  })

}