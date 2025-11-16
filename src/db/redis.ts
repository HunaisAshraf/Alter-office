import Redis from "ioredis";
import { config } from "../config/config";

const redisClient = new Redis(config.redisUrl);

redisClient.on("connect", () => {
  console.log("redis connection successfull");
});

redisClient.on("error", (err) => {
  console.error("Redis error:", err);
});

export default redisClient;
