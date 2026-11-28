import { authService } from '@gateway/services/api/auth.service';
import { AxiosResponse, isAxiosError } from 'axios';
import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

export class SignUp {
  public async create(req: Request, res: Response): Promise<void> {
    let response: AxiosResponse;

    try {
      response = await authService.signUp(req.body);
    } catch (error) {
      if (isAxiosError(error) && error.response && error.response.status < 500) {
        res.status(error.response.status).json(error.response.data);
        return;
      }

      res
        .status(StatusCodes.BAD_GATEWAY)
        .json({ message: 'Auth service could not complete signup' });
      return;
    }

    req.session = { jwt: response.data.token };

    res
      .status(StatusCodes.CREATED)
      .json({ message: response.data.message, user: response.data.user });
  }
}
