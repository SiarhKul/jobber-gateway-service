import { Request, Response } from 'express';
import { AxiosResponse } from 'axios';
import { StatusCodes } from 'http-status-codes';
import { authService } from '@gateway/services/api/auth.service';

export class Search {
  public async gigById(req: Request, res: Response): Promise<void> {
    const response: AxiosResponse = await authService.getGigById(req.params.gigId);
    res.status(StatusCodes.OK).json({ message: response.data.message, gig: response.data.gig });
  }

  public async gigs(req: Request, res: Response): Promise<void> {
    const { from, size, type } = req.params;

    const query = Object.entries(req.query)
      .map(([key, value]) => `${key}=${value}`)
      .join('&');
    console.log('----1', query);
    const response: AxiosResponse = await authService.getGigs(query, from, size, type);

    res.status(StatusCodes.OK).json({
      message: response.data.message,
      gigs: response.data.gigs,
      total: response.data.total
    });
  }
}
