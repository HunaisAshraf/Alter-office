import { NextFunction, Request, Response } from "express";
import { IAuthService } from "../interfaces/service/IAuthService";
import { AppCreationRequest } from "../models/auth/auth";
import { AppError } from "../utils/utils";

export class AuthController {
  private svc: IAuthService;
  constructor(svc: IAuthService) {
    this.svc = svc;
  }

  registerApp = async (
    req: Request<{}, {}, AppCreationRequest>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const app = await this.svc.registerApp(req.body);

      res.status(201).json({ success: true, data: app });
    } catch (error) {
      next(error);
    }
  };

  getApiKey = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const appId = req.query.appId;
      if (!appId || typeof appId !== "string") {
        throw new AppError("appId is required", 400);
      }

      const apiKey = await this.svc.getApiKey(appId);
      if (!apiKey) {
        throw new AppError("API key not found", 404);
      }

      res.status(200).json({ success: true, data: apiKey });
    } catch (error) {
      next(error);
    }
  };

  revokeApiKey = async (
    req: Request<{}, {}, { appId: string }>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const appId = req.body.appId;
      if (!appId) {
        throw new AppError("appId is required", 400);
      }

      await this.svc.revokeApiKey(appId);

      res.status(200).json({ success: true, message: "API key revoked" });
    } catch (error) {
      next(error);
    }
  };
}
