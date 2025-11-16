export type AnalyticsEvent = {
  event: string;
  userId: string | null;
  url: string | null;
  referrer: string | null;
  device: string | null;
  ipAddress: string | null;
  timestamp: string;
  metadata: Record<string, any>;
};

export type EventsSummaryQuery = {
  event: string;
  appId: number | null;
  startDate: string | null;
  endDate: string | null;
};
