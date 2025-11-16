import { PoolClient } from "pg";
import { IAuthRepo } from "../interfaces/repository/IAuthRepo";
import { IAuthService } from "../interfaces/service/IAuthService";
import { AppCreationRequest, AppCreationResponse } from "../models/auth/auth";
import { transactionHandler } from "../utils/transcation";
import { AppError, generateApiKey } from "../utils/utils";

export class AuthService implements IAuthService {
  private repo: IAuthRepo;
  constructor(repo: IAuthRepo) {
    this.repo = repo;
  }

  async registerApp(body: AppCreationRequest): Promise<AppCreationResponse> {
    return transactionHandler(async (client: PoolClient) => {
      const exists = await this.repo.appExists(body.domain);
      if (exists) {
        throw new AppError("App with this domain already exists", 400);
      }
      const appId = await this.repo.createApp(client, body);

      const apiKey = generateApiKey();

      await this.repo.createApiKey(client, {
        appId,
        apiKey,
        isActive: true,
        createdAt: body.createdAt,
      });

      return {
        appId,
        apiKey,
      };
    });
  }

  async getApiKey(appId: string): Promise<string | null> {
    try {
      const apiKey = await this.repo.getApiKey(appId);
      return apiKey;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async revokeApiKey(appId: string): Promise<void> {
    try {
      return await this.repo.revokeApiKey(appId);
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async validateApiKey(apiKey: string): Promise<number> {
    try {
      return await this.repo.validateApiKey(apiKey);
    } catch (error: any) {
      throw new Error(error);
    }
  }
}
