import { IAuthRepo } from "../interfaces/repository/IAuthRepo";
import { IAuthService } from "../interfaces/service/IAuthService";
import { AppCreationRequest, AppCreationResponse } from "../models/auth/auth";
import { AppError, generateApiKey } from "../utils/utils";

export class AuthService implements IAuthService {
  private repo: IAuthRepo;
  constructor(repo: IAuthRepo) {
    this.repo = repo;
  }

  async registerApp(body: AppCreationRequest): Promise<AppCreationResponse> {
    try {
      const appId = await this.repo.createApp(body);

      const apiKey = generateApiKey();

      await this.repo.createApiKey({
        appId,
        apiKey,
        isActive: true,
        createdAt: body.createdAt,
      });

      return {
        appId,
        apiKey,
      };
    } catch (error: any) {
      throw new Error(error);
    }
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
      await this.repo.revokeApiKey(appId);
    } catch (error: any) {
      throw new Error(error);
    }
  }
}
