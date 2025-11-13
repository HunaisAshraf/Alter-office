import { IAnalyticsRepo } from "../interfaces/repository/IAnalyticsRepo";
import { IAnalyticsService } from "../interfaces/service/IAnalyticsService";

export class AnalyticsService implements IAnalyticsService {
  private repo: IAnalyticsRepo;
  constructor(repo: IAnalyticsRepo) {
    this.repo = repo;
  }
}
