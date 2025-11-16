import crypto from "crypto";

export class AppError extends Error {
  constructor(public message: string, public statusCode: number) {
    super(message);
    this.statusCode = statusCode || 500;
    this.name = "AppError";
  }
}

export function generateApiKey(): string {
  return crypto.randomBytes(32).toString("hex"); // 64 chars
}
