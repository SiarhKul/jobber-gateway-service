import express, { Router } from 'express';
import { CurrentUser } from '../controller/auth/current-user';
import { authMiddleWare } from '@gateway/services/auth-middleware';

class CurrentUserRoutes {
  private router: Router;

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

    return this.router;
  }
}

export const currentUserRoutes: CurrentUserRoutes = new CurrentUserRoutes();
