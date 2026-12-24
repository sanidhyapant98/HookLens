import { NextFunction, Response } from 'express';
import { AppError } from '../utils/AppError';
import { errorResponse } from '../utils/response';

export const errorMiddleware = (
  err: AppError | Error,
  _req: import('express').Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): Response => {
  let statusCode = 500;
  let message = 'Internal Server Error';

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = err.message;
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid resource ID';
  } else if ((err as Error & { code?: number }).code === 11000) {
    statusCode = 409;
    message = 'Duplicate field value';
  }

  console.error('Error:', err.message);
  if (process.env.NODE_ENV === 'development') {
    console.error(err.stack);
  }

  return res.status(statusCode).json(errorResponse(message));
};
