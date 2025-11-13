import { Pool } from "pg";
import { IAnalyticsRepo } from "../interfaces/repository/IAnalyticsRepo";

export class AnalyticsRepo implements IAnalyticsRepo {
  private db: Pool;
  constructor(db: Pool) {
    this.db = db;
  }
}
