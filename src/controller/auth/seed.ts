import { authService } from '@gateway/services/api/auth.service';
import { isAxiosError } from 'axios';
import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

export class AuthSeed {
  public async create(req: Request, res: Response): Promise<void> {
    try {
      const response = await authService.seed(req.params.count);
      res.status(StatusCodes.CREATED).json({ message: response.data.message });
    } catch (error) {
      if (isAxiosError(error) && error.response && error.response.status < 500) {
        res.status(error.response.status).json(error.response.data);
        return;
      }

      res.status(StatusCodes.BAD_GATEWAY).json({ message: 'Auth service could not seed users' });
    }
  }
}
