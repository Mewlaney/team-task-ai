import { Request, Response, NextFunction } from 'express';
import jwt from "jsonwebtoken";
import { ApiError } from '../utils/ApiError.js';
import envConfig from '../config/env.config.js';

const checkUser = (req: Request, _res: Response, next: NextFunction) => {
  const token = req.cookies.token;

  if (!token) {
    throw new ApiError(401, "Unauthorized: No token provided");
  }

  try {
    const decoded = jwt.verify(token, envConfig.JWT_SECRET) as { id: string };
    req.userId  = decoded.id;
  } catch {
    throw new ApiError(401, "Unauthorized: Invalid token");
  }

  next();
};

export default checkUser;