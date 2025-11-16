import {
  AnalyticsEvent,
  EventsSummaryQuery,
} from "../../models/analytics/analytics";

export interface IAnalyticsRepo {
  collectAnalytics(appId: number, event: AnalyticsEvent): Promise<void>;
  getEventsSummary(event: EventsSummaryQuery): Promise<any>;
  getUserStats(userId: string): Promise<any>;
}
