import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/utils";

export const errorHandler = (
  error: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  res.status(error.statusCode).json({ success: false, message: error.message });
};
