import express from "express";
import { AnalyticsRepo } from "../repository/analyticsRepo";
import pool from "../db/db";
import { AnalyticsService } from "../service/analyticsService";
import { AnalyticsController } from "../controllers/analyticsController";

const router = express.Router();

const analyticsRepo = new AnalyticsRepo(pool);
const analyticsService = new AnalyticsService(analyticsRepo);
const controller = new AnalyticsController(analyticsService);

router.get("/", controller.getAnalytics);

export default router;
