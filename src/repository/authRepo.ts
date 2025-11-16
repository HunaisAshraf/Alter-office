import { Pool, PoolClient } from "pg";
import { IAuthRepo } from "../interfaces/repository/IAuthRepo";
import { AppCreationRequest } from "../models/auth/auth";
import { ApiKeysModel } from "../models/database/database";
import { AppError } from "../utils/utils";

export class AuthRepo implements IAuthRepo {
  private db: Pool;
  constructor(db: Pool) {
    this.db = db;
  }

  async appExists(domain: string): Promise<boolean> {
    try {
      const query = `
      SELECT EXISTS (
        SELECT 1 FROM apps WHERE domain = $1
      ) AS exists
`;
      const result = await this.db.query(query, [domain]);
      return result.rows[0].exists;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async createApp(
    client: PoolClient,
    data: AppCreationRequest
  ): Promise<number> {
    const conn = client || this.db;

    try {
      const query =
        "INSERT INTO apps (domain, created_at) VALUES ($1,$2) RETURNING id;";
      const result = await conn.query(query, [data.domain, data.createdAt]);

      return result.rows[0].id;
    } catch (error: any) {
      throw new Error(error);
    }
  }
  async createApiKey(client: PoolClient, data: ApiKeysModel): Promise<void> {
    const conn = client || this.db;
    try {
      const query = `INSERT INTO api_keys (app_id, api_key, is_active, created_at)
         VALUES ($1, $2, $3, $4)`;

      await conn.query(query, [
        data.appId,
        data.apiKey,
        data.isActive,
        data.createdAt,
      ]);
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async getApiKey(appId: string): Promise<string | null> {
    try {
      const query = `SELECT api_key
            FROM api_keys
            WHERE app_id = $1 AND is_active = TRUE
            `;
      const result = await this.db.query(query, [appId]);
      if (result.rows.length > 0) {
        return result.rows[0].api_key;
      }
      return null;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async revokeApiKey(appId: string): Promise<void> {
    try {
      const query = ` UPDATE api_keys
          SET is_active = FALSE
          WHERE app_id = $1
          `;
      await this.db.query(query, [appId]);
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async validateApiKey(apiKey: string): Promise<number> {
    try {
      const query = `
            SELECT app_id 
            FROM api_keys
            WHERE api_key = $1 AND is_active = TRUE`;
      const result = await this.db.query(query, [apiKey]);
      if (result.rows.length === 0) {
        throw new AppError("invalid api Key", 401);
      }
      return result.rows[0].app_id;
    } catch (error: any) {
      throw new Error(error);
    }
  }
}
