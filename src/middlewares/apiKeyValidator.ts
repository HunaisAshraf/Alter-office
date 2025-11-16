import { NextFunction, Request, Response } from "express";
import { IAuthService } from "../interfaces/service/IAuthService";
import { AppError } from "../utils/utils";

export const apiKeyValidator =
  (svc: IAuthService) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const apiKey = req.header("x-api-key");

      if (!apiKey) {
        throw new AppError("API key missing", 401);
      }
      const appId = await svc.validateApiKey(apiKey);

      if (!appId) {
        throw new AppError("invalid api key", 401);
      }

      req.appId = appId;
      next();
    } catch (error) {
      next(error);
    }
  };
