import { AxiosResponse } from 'axios';
import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { authService } from '../../services/api/auth.service';

export class Refresh {
  public async token(req: Request, res: Response): Promise<void> {
    const response: AxiosResponse = await authService.getRefreshToken(req.params.username);
    req.session = { jwt: response.data.token };
    res.status(StatusCodes.OK).json({
      message: response.data.message,
      user: response.data.user,
      token: response.data.token
    });
  }
}
