import { Request, Response, NextFunction } from 'express';
import {
  createEndpoint,
  getEndpoints,
  getEndpointById,
  updateEndpoint,
  deleteEndpoint,
  toggleEndpoint,
} from '../services/endpoint.service';
import { successResponse } from '../utils/response';
import { AppError } from '../utils/AppError';
import { AuthRequest } from '../middleware/auth.middleware';

export const createEndpointHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const userId = (req as AuthRequest).userId;
  if (!userId) {
    throw new AppError('User not authenticated', 401);
  }

  const { name, url, secret } = req.body;

  const endpoint = await createEndpoint(userId, { name, url, secret });

  res.status(201).json(
    successResponse(
      {
        id: endpoint._id,
        name: endpoint.name,
        url: endpoint.url,
        isActive: endpoint.isActive,
        createdAt: endpoint.createdAt,
      },
      'Endpoint created successfully',
    ),
  );
};

export const getEndpointsHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const userId = (req as AuthRequest).userId;
  if (!userId) {
    throw new AppError('User not authenticated', 401);
  }

  const endpoints = await getEndpoints(userId);

  res.json(
    successResponse(
      endpoints.map((e) => ({
        id: e._id,
        name: e.name,
        url: e.url,
        isActive: e.isActive,
        createdAt: e.createdAt,
      })),
      'Endpoints retrieved successfully',
    ),
  );
};

export const getEndpointHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const userId = (req as AuthRequest).userId;
  if (!userId) {
    throw new AppError('User not authenticated', 401);
  }

  const endpoint = await getEndpointById(req.params.id as string as string, userId);
  if (!endpoint) {
    throw new AppError('Endpoint not found', 404);
  }

  res.json(
    successResponse(
      {
        id: endpoint._id,
        name: endpoint.name,
        url: endpoint.url,
        secret: endpoint.secret,
        isActive: endpoint.isActive,
        createdAt: endpoint.createdAt,
        updatedAt: endpoint.updatedAt,
      },
      'Endpoint retrieved successfully',
    ),
  );
};

export const updateEndpointHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const userId = (req as AuthRequest).userId;
  if (!userId) {
    throw new AppError('User not authenticated', 401);
  }

  const endpoint = await updateEndpoint(req.params.id as string, userId, req.body);
  if (!endpoint) {
    throw new AppError('Endpoint not found', 404);
  }

  res.json(
    successResponse(
      {
        id: endpoint._id,
        name: endpoint.name,
        url: endpoint.url,
        isActive: endpoint.isActive,
        updatedAt: endpoint.updatedAt,
      },
      'Endpoint updated successfully',
    ),
  );
};

export const deleteEndpointHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const userId = (req as AuthRequest).userId;
  if (!userId) {
    throw new AppError('User not authenticated', 401);
  }

  const deleted = await deleteEndpoint(req.params.id as string, userId);
  if (!deleted) {
    throw new AppError('Endpoint not found', 404);
  }

  res.json(successResponse(null, 'Endpoint deleted successfully'));
};

export const toggleEndpointHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  const userId = (req as AuthRequest).userId;
  if (!userId) {
    throw new AppError('User not authenticated', 401);
  }

  const { isActive } = req.body;
  if (typeof isActive !== 'boolean') {
    throw new AppError('isActive must be a boolean', 400);
  }

  const endpoint = await toggleEndpoint(req.params.id as string, userId, isActive);
  if (!endpoint) {
    throw new AppError('Endpoint not found', 404);
  }

  res.json(
    successResponse(
      { id: endpoint._id, isActive: endpoint.isActive },
      `Endpoint ${isActive ? 'enabled' : 'disabled'} successfully`,
    ),
  );
};
