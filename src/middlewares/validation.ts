import { NextFunction, Request, Response } from "express";
import { AppCreationRequest } from "../models/auth/auth";
import { AppError } from "../utils/utils";

export const registerValidator = (
  req: Request<{}, {}, AppCreationRequest>,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.body) {
      throw new AppError("Request body is required", 400);
    }

    const { domain, createdAt } = req.body;

    if (!domain || domain.trim() === "") {
      throw new AppError("domain is required", 400);
    }

    if (!createdAt || createdAt.trim() === "") {
      throw new AppError("createdAt is required", 400);
    }

    next();
  } catch (error) {
    next(error);
  }
};
