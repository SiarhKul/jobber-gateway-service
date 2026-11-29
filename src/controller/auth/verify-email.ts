import { authService } from '@gateway/services/api/auth.service';
import { AxiosResponse, isAxiosError } from 'axios';
import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

export class VerifyEmail {
  public async update(req: Request, res: Response): Promise<void> {
    let response: AxiosResponse;

    try {
      response = await authService.verifyEmail(req.body.token);
    } catch (error) {
      if (isAxiosError(error) && error.response && error.response.status < 500) {
        res.status(error.response.status).json(error.response.data);
        return;
      }

      res
        .status(StatusCodes.BAD_GATEWAY)
        .json({ message: 'Auth service could not verify email' });
      return;
    }

    res.status(StatusCodes.OK).json({
      message: response.data.message,
      user: response.data.user
    });
  }
}
