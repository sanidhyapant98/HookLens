import { Request, Response, NextFunction } from 'express';
import {
  registerUser,
  loginUser,
  getUserById,
} from '../services/auth.service';
import { successResponse } from '../utils/response';
import { AppError } from '../utils/AppError';
import { AuthRequest } from '../middleware/auth.middleware';

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const { name, email, password } = req.body;

  const { user, token } = await registerUser(name, email, password);

  res.status(201).json(
    successResponse(
      { user: { id: user._id, name: user.name, email: user.email }, token },
      'User registered successfully',
    ),
  );
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const { email, password } = req.body;

  const { user, token } = await loginUser(email, password);

  res.json(
    successResponse(
      { user: { id: user._id, name: user.name, email: user.email }, token },
      'Login successful',
    ),
  );
};

export const getMe = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const userId = req.userId;
  if (!userId) {
    throw new AppError('User not authenticated', 401);
  }

  const user = await getUserById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }

  res.json(
    successResponse({ user: { id: user._id, name: user.name, email: user.email } }, 'User retrieved'),
  );
};
