import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  createEndpointHandler,
  getEndpointsHandler,
  getEndpointHandler,
  updateEndpointHandler,
  deleteEndpointHandler,
  toggleEndpointHandler,
} from '../controllers/endpoint.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
    body('url').trim().notEmpty().withMessage('URL is required'),
    body('secret').optional().trim().notEmpty().withMessage('Secret cannot be empty'),
  ],
  validate,
  createEndpointHandler,
);

router.get('/', getEndpointsHandler);

router.get(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid endpoint ID')],
  validate,
  getEndpointHandler,
);

router.patch(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid endpoint ID'),
    body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
    body('url').optional().trim().notEmpty().withMessage('URL cannot be empty'),
    body('secret').optional().trim().notEmpty().withMessage('Secret cannot be empty'),
    body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
  ],
  validate,
  updateEndpointHandler,
);

router.delete(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid endpoint ID')],
  validate,
  deleteEndpointHandler,
);

router.patch(
  '/:id/toggle',
  [
    param('id').isMongoId().withMessage('Invalid endpoint ID'),
    body('isActive').isBoolean().withMessage('isActive must be a boolean'),
  ],
  validate,
  toggleEndpointHandler,
);

export default router;
