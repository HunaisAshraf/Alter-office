import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/utils";

export const errorHandler = (
  error: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(error);
  res
    .status(error.statusCode || 500)
    .json({ success: false, message: error.message });
};
