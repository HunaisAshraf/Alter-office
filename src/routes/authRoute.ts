import express from "express";
import pool from "../db/db";
import { AuthRepo } from "../repository/authRepo";
import { AuthService } from "../service/authService";
import { AuthController } from "../controllers/authController";
import { registerValidator } from "../middlewares/validation";
import { redisRateLimiter } from "../middlewares/rateLimitter";

const router = express.Router();

const authRepo = new AuthRepo(pool);
const authService = new AuthService(authRepo);
const controller = new AuthController(authService);

router.post("/register", registerValidator, controller.registerApp);
router.get("/api-key", controller.getApiKey);
router.post("/revoke", controller.revokeApiKey);

export default router;
