import express from "express";
import pool from "../db/db";
import { AuthRepo } from "../repository/authRepo";
import { AuthService } from "../service/authService";
import { AuthController } from "../controllers/authController";

const router = express.Router();

const authRepo = new AuthRepo(pool);
const authService = new AuthService(authRepo);
const controller = new AuthController(authService);

router.get("/", controller.register);

export default router;
