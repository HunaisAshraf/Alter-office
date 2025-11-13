import { IAuthRepo } from "../interfaces/repository/IAuthRepo";
import { IAuthService } from "../interfaces/service/IAuthService";

export class AuthService implements IAuthService {
  private repo: IAuthRepo;
  constructor(repo: IAuthRepo) {
    this.repo = repo;
  }
}
