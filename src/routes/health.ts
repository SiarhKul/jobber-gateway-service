import { HealthController } from '@gateway/controller/health';
import express, { Router } from 'express';

class HealthRoutes {
  private router: Router;

  constructor() {
    this.router = express.Router();
  }
  //'/api/gateway/v1';
  public routes(): Router {
    this.router.get('/gateway-health', HealthController.prototype.health);

    return this.router;
  }
}

export const healthRoutes: HealthRoutes = new HealthRoutes();
