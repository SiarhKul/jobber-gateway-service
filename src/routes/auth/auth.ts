import { SignUp } from '../../controller/auth/signup';
import { SignIn } from '../../controller/auth/signin';
import express, { Router } from 'express';
import { VerifyEmail } from '../../controller/auth/verify-email';

class AuthRoutes {
  private router!: Router;

  constructor() {
    this.router = express.Router();
  }
  //'/api/gateway/v1';
  public routes(): Router {
    this.router.post('/auth/signup', SignUp.prototype.create);
    this.router.post('/auth/signin', SignIn.prototype.read);
    this.router.put('/auth/verify-email', VerifyEmail.prototype.update);

    return this.router;
  }
}

export const authRoutes: AuthRoutes = new AuthRoutes();
