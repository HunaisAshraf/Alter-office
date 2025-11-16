import { Request, Response, NextFunction } from "express";
import { IAnalyticsService } from "../interfaces/service/IAnalyticsService";
import {
  AnalyticsEvent,
  EventsSummaryQuery,
} from "../models/analytics/analytics";
import { AppError } from "../utils/utils";

export class AnalyticsController {
  private svc: IAnalyticsService;
  constructor(svc: IAnalyticsService) {
    this.svc = svc;
  }
  collectAnalytics = async (
    req: Request<{}, {}, AnalyticsEvent>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      if (!req.body) {
        throw new AppError("invalid body", 400);
      }
      const appId = req.appId;
      if (!appId) {
        throw new AppError("appId missing in request", 400);
      }

      await this.svc.collectAnalytics(appId, req.body);

      res.status(201).json({ success: true });
    } catch (error) {
      next(error);
    }
  };

  getEventSummary = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { appId, endDate, event, startDate } = req.query;
      if (!event || typeof event !== "string") {
        throw new AppError("event query param is required", 400);
      }
      const eventQuery: EventsSummaryQuery = {
        event: event,
        appId: appId ? Number(appId) : null,
        startDate: typeof startDate === "string" ? startDate : null,
        endDate: typeof endDate === "string" ? endDate : null,
      };

      const summary = await this.svc.getEventsSummary(eventQuery);

      console.log(summary);

      res.status(200).json({ success: true, data: summary });
    } catch (error) {
      next(error);
    }
  };

  getUserStats = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req.query;
      if (!userId || typeof userId !== "string") {
        throw new AppError("userId query param is required", 400);
      }

      const stats = await this.svc.getUserStats(userId);

      res.status(200).json({ success: true, data: stats });
    } catch (error) {
      next(error);
    }
  };
}
