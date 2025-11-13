import { IAnalyticsService } from "../interfaces/service/IAnalyticsService";

export class AnalyticsController {
  private svc: IAnalyticsService;
  constructor(svc: IAnalyticsService) {
    this.svc = svc;
  }
  getAnalytics() {}
}
