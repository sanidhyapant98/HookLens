import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { AppError } from '../utils/AppError';
import { env } from '../config/env';

export interface AuthRequest extends Request {
  userId?: string;
}

export const authenticate = (
  req: AuthRequest,
  _res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Access denied. No token provided.', 401);
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload | string;
    if (typeof decoded === 'object' && decoded !== null && 'userId' in decoded) {
      req.userId = decoded.userId as string;
    } else {
      throw new AppError('Invalid token.', 401);
    }
    next();
  } catch {
    throw new AppError('Invalid or expired token.', 401);
  }
};
