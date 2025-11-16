import express from "express";
import { AnalyticsRepo } from "../repository/analyticsRepo";
import pool from "../db/db";
import { AnalyticsService } from "../service/analyticsService";
import { AnalyticsController } from "../controllers/analyticsController";
import { apiKeyValidator } from "../middlewares/apiKeyValidator";
import { AuthRepo } from "../repository/authRepo";
import { AuthService } from "../service/authService";
import { redisRateLimiter } from "../middlewares/rateLimitter";

const router = express.Router();

const authRepo = new AuthRepo(pool);
const authService = new AuthService(authRepo);

const analyticsRepo = new AnalyticsRepo(pool);
const analyticsService = new AnalyticsService(analyticsRepo);
const controller = new AnalyticsController(analyticsService);

const apiValidator = apiKeyValidator(authService);

router.post(
  "/collect",
  apiValidator,
  redisRateLimiter,
  controller.collectAnalytics
);
router.get(
  "/event-summary",
  apiValidator,
  redisRateLimiter,
  controller.getEventSummary
);
router.get(
  "/user-stats",
  apiValidator,
  redisRateLimiter,
  controller.getUserStats
);

export default router;
