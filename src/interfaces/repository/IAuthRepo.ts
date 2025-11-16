import { AppCreationRequest } from "../../models/auth/auth";
import { ApiKeysModel } from "../../models/database/database";

export interface IAuthRepo {
  createApp: (data: AppCreationRequest) => Promise<number>;
  createApiKey: (data: ApiKeysModel) => Promise<void>;
  getApiKey: (appId: string) => Promise<string | null>;
  revokeApiKey(appId: string): Promise<void>;
}
