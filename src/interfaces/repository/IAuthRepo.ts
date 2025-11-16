import { PoolClient } from "pg";
import { AppCreationRequest } from "../../models/auth/auth";
import { ApiKeysModel } from "../../models/database/database";

export interface IAuthRepo {
  appExists: (domain: string) => Promise<boolean>;
  createApp: (client: PoolClient, data: AppCreationRequest) => Promise<number>;
  createApiKey: (client: PoolClient, data: ApiKeysModel) => Promise<void>;
  getApiKey: (appId: string) => Promise<string | null>;
  revokeApiKey(appId: string): Promise<void>;
  validateApiKey(apiKey: string): Promise<number>;
}
