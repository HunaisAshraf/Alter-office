import {
  AnalyticsEvent,
  EventsSummaryQuery,
} from "../../models/analytics/analytics";

export interface IAnalyticsService {
  collectAnalytics(appId: number, event: AnalyticsEvent): Promise<void>;
  getEventsSummary(event: EventsSummaryQuery): Promise<any>;
  getUserStats(userId: string): Promise<any>;
}
