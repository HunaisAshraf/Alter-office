import dotenv from "dotenv";
import { PoolConfig } from "pg";
dotenv.config();

interface DBConfig {
  user: string;
  host: string;
  database: string;
  password: string;
  port: number;
}

interface configType {
  port: number;
  dBConfig: DBConfig;
  redisUrl: string;
}

export const config: configType = {
  port: Number(process.env.PORT) || 3000,
  dBConfig: {
    user: process.env.DBUSER || "user",
    password: process.env.DBPASSWORD || "1234",
    host: process.env.DBHOST || "localhost",
    database: process.env.DBNAME || "analytics",
    port: Number(process.env.DBPORT) || 5440,
  },
  redisUrl: process.env.REDIS_URL || "redis://localhost:6379",
};
