import { RateLimiterRedis } from "rate-limiter-flexible";
import { Request, Response, NextFunction } from "express";
import redisClient from "../db/redis";
import { AppError } from "../utils/utils";

const rateLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: "rate-limit",
  points: 50,
  duration: 60,
  blockDuration: 60,
});

export const redisRateLimiter = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const key = req.header("x-api-key") || req.ip;

    await rateLimiter.consume(key!);
    next();
  } catch (error) {
    next(new AppError("too many requests", 429));
  }
};
