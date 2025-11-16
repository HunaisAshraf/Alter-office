import { Pool } from "pg";
import { IAnalyticsRepo } from "../interfaces/repository/IAnalyticsRepo";
import {
  AnalyticsEvent,
  EventsSummaryQuery,
} from "../models/analytics/analytics";

export class AnalyticsRepo implements IAnalyticsRepo {
  private db: Pool;
  constructor(db: Pool) {
    this.db = db;
  }

  async collectAnalytics(appId: number, event: AnalyticsEvent): Promise<void> {
    try {
      const query = `
        INSERT INTO events (
          app_id,
          user_id,
          event,
          url,
          device,
          ip_address,
          meta_data,
          created_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      `;
      await this.db.query(query, [
        appId,
        event.userId,
        event.event,
        event.url,
        event.device,
        event.ipAddress,
        event.metadata,
        event.timestamp,
      ]);
    } catch (error) {
      throw error;
    }
  }

  async getEventsSummary(event: EventsSummaryQuery): Promise<any> {
    try {
      const query = `
       SELECT
        id,
        app_id,
        user_id,
        event,
        url,
        device,
        ip_address,
        meta_data,
        created_at
      FROM events
      WHERE 
        event = $1
        AND ($2::int IS NULL OR app_id = $2)
        AND ($3::timestamptz IS NULL OR created_at >= $3)
        AND ($4::timestamptz IS NULL OR created_at <= $4)
      `;
      const result = await this.db.query(query, [
        event.event,
        event.appId,
        event.startDate,
        event.endDate,
      ]);
      return result.rows.map((row) => ({
        id: row.id,
        appId: row.app_id,
        userId: row.user_id,
        event: row.event,
        url: row.url,
        device: row.device,
        ipAddress: row.ip_address,
        metaData: row.meta_data,
        createdAt: row.created_at,
      }));
    } catch (error) {
      throw error;
    }
  }

  async getUserStats(userId: string): Promise<any> {
    try {
      const query = `
        SELECT
          user_id AS userid,
          device,
          COUNT(*) AS event_count
        FROM events
        WHERE user_id = $1
        GROUP BY user_id, device
      `;
      const result = await this.db.query(query, [userId]);

      return result.rows.map((row) => ({
        userId: row.userid,
        device: row.device,
        eventCount: Number(row.event_count),
      }));
    } catch (error) {
      throw error;
    }
  }
}
