import express, { Router } from 'express';
import { CurrentUser } from '../controller/auth/current-user';
import { authMiddleWare } from '@gateway/services/auth-middleware';
import { Refresh } from '../controller/auth/refresh-token';

class CurrentUserRoutes {
  private router: Router;

  //'/api/gateway/v1';
  constructor() {
    this.router = express.Router();
  }

  public routes(): Router {
    this.router.get(
      '/auth/currentuser',
      authMiddleWare.checkAuthentication,
      CurrentUser.prototype.read
    );

    this.router.post(
      '/auth/resend-email',
      authMiddleWare.checkAuthentication,
      CurrentUser.prototype.resendEmail
    );

    this.router.get(
      '/auth/refresh-token/:username',
      authMiddleWare.checkAuthentication,
      Refresh.prototype.token
    );
    return this.router;
  }
}

export const currentUserRoutes: CurrentUserRoutes = new CurrentUserRoutes();
