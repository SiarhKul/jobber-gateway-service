import { Application } from 'express';
import { healthRoutes } from './routes/health';
import { authRoutes } from './routes/auth/auth';
import { currentUserRoutes } from './routes/current-user';
import { authMiddleWare } from './services/auth-middleware';
import { searchRoutes } from './routes/search';
import { buyerRoutes } from './routes/buyer';

const BASE_PATH = '/api/gateway/v1';

export const appRouts = (app: Application) => {
  app.use('', healthRoutes.routes());
  app.use('', searchRoutes.routes());

  app.use(BASE_PATH, authRoutes.routes());
  app.use(BASE_PATH, authMiddleWare.verifyUser, currentUserRoutes.routes());
  app.use(BASE_PATH, authMiddleWare.verifyUser, buyerRoutes.routes());
};
