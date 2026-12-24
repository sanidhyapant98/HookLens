import mongoose from 'mongoose';
import WebhookEndpoint, { IWebhookEndpoint } from '../models/WebhookEndpoint.model';
import { AppError } from '../utils/AppError';
import { isSshHrefBlocked } from '../utils/ssrf';

export const createEndpoint = async (
  userId: string,
  data: { name: string; url: string; secret?: string },
): Promise<IWebhookEndpoint> => {
  const ssrfCheck = isSshHrefBlocked(data.url);
  if (ssrfCheck.blocked) {
    throw new AppError(ssrfCheck.reason || 'Invalid URL', 400);
  }

  const existing = await WebhookEndpoint.findOne({ userId, url: data.url });
  if (existing) {
    throw new AppError('Endpoint URL already registered', 409);
  }

  const endpoint = await WebhookEndpoint.create({
    userId: new mongoose.Types.ObjectId(userId),
    name: data.name,
    url: data.url,
    secret: data.secret,
    isActive: true,
  });

  return endpoint;
};

export const getEndpoints = async (
  userId: string,
): Promise<IWebhookEndpoint[]> => {
  return WebhookEndpoint.find({ userId }).sort({ createdAt: -1 });
};

export const getEndpointById = async (
  endpointId: string,
  userId: string,
): Promise<IWebhookEndpoint | null> => {
  return WebhookEndpoint.findOne({ _id: endpointId, userId });
};

export const updateEndpoint = async (
  endpointId: string,
  userId: string,
  data: { name?: string; url?: string; secret?: string; isActive?: boolean },
): Promise<IWebhookEndpoint | null> => {
  if (data.url) {
    const ssrfCheck = isSshHrefBlocked(data.url);
    if (ssrfCheck.blocked) {
      throw new AppError(ssrfCheck.reason || 'Invalid URL', 400);
    }

    const existing = await WebhookEndpoint.findOne({
      userId,
      url: data.url,
      _id: { $ne: endpointId },
    });
    if (existing) {
      throw new AppError('Endpoint URL already registered', 409);
    }
  }

  return WebhookEndpoint.findOneAndUpdate(
    { _id: endpointId, userId },
    { $set: data },
    { new: true, runValidators: true },
  );
};

export const deleteEndpoint = async (
  endpointId: string,
  userId: string,
): Promise<boolean> => {
  const result = await WebhookEndpoint.deleteOne({ _id: endpointId, userId });
  return result.deletedCount === 1;
};

export const toggleEndpoint = async (
  endpointId: string,
  userId: string,
  isActive: boolean,
): Promise<IWebhookEndpoint | null> => {
  return WebhookEndpoint.findOneAndUpdate(
    { _id: endpointId, userId },
    { $set: { isActive } },
    { new: true },
  );
};
