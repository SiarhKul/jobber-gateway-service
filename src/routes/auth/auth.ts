import { SignUp } from '../../controller/auth/signup';
import { SignIn } from '../../controller/auth/signin';
import express, { Router } from 'express';
import { VerifyEmail } from '../../controller/auth/verify-email';
import { Password } from '../../controller/auth/password';
import { AuthSeed } from '@gateway/controller/auth/seed';

class AuthRoutes {
  private router!: Router;

  constructor() {
    this.router = express.Router();
  }
  //     '/api/gateway/v1';
  public routes(): Router {
    this.router.post('/auth/signup', SignUp.prototype.create);
    this.router.post('/auth/signin', SignIn.prototype.read);
    this.router.put('/auth/verify-email', VerifyEmail.prototype.update);
    this.router.put('/auth/forgot-password', Password.prototype.forgotPassword);
    this.router.put('/auth/reset-password/:token', Password.prototype.resetPassword);
    this.router.put('/auth/change-password', Password.prototype.changePassword);
    this.router.put('/auth/seed/:count', AuthSeed.prototype.create);

    return this.router;
  }
}

export const authRoutes: AuthRoutes = new AuthRoutes();
