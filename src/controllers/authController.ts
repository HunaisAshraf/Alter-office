import { IAuthService } from "../interfaces/service/IAuthService";

export class AuthController {
  private svc: IAuthService;
  constructor(svc: IAuthService) {
    this.svc = svc;
  }

  register() {}
}
