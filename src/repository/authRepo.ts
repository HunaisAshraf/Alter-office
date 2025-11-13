import { Pool } from "pg";
import { IAuthRepo } from "../interfaces/repository/IAuthRepo";

export class AuthRepo implements IAuthRepo {
  private db: Pool;
  constructor(db: Pool) {
    this.db = db;
  }
}
