import { IAnalyticsRepo } from "../interfaces/repository/IAnalyticsRepo";
import { IAnalyticsService } from "../interfaces/service/IAnalyticsService";
import {
  AnalyticsEvent,
  EventsSummaryQuery,
} from "../models/analytics/analytics";

export class AnalyticsService implements IAnalyticsService {
  private repo: IAnalyticsRepo;
  constructor(repo: IAnalyticsRepo) {
    this.repo = repo;
  }

  async collectAnalytics(appId: number, event: AnalyticsEvent): Promise<void> {
    try {
      await this.repo.collectAnalytics(appId, event);
    } catch (error) {
      throw error;
    }
  }

  async getEventsSummary(event: EventsSummaryQuery): Promise<any> {
    try {
      return await this.repo.getEventsSummary(event);
    } catch (error) {
      throw error;
    }
  }

  async getUserStats(userId: string): Promise<any> {
    try {
      return await this.repo.getUserStats(userId);
    } catch (error) {
      throw error;
    }
  }
}
