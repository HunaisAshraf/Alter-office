import {
  AppCreationRequest,
  AppCreationResponse,
} from "../../models/auth/auth";

export interface IAuthService {
  registerApp(body: AppCreationRequest): Promise<AppCreationResponse>;
  getApiKey(appId: string): Promise<string | null>;
  revokeApiKey(appId: string): Promise<void>;
  validateApiKey(apiKey: string): Promise<boolean>;
}
