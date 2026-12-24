import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IWebhookEndpoint extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  url: string;
  secret: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const webhookEndpointSchema = new Schema<IWebhookEndpoint>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Endpoint name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    url: {
      type: String,
      required: [true, 'Endpoint URL is required'],
      trim: true,
    },
    secret: {
      type: String,
      required: [true, 'Secret key is required'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

webhookEndpointSchema.index({ userId: 1, url: 1 }, { unique: true });
webhookEndpointSchema.index({ userId: 1, createdAt: -1 });

const WebhookEndpoint: Model<IWebhookEndpoint> = mongoose.model<IWebhookEndpoint>(
  'WebhookEndpoint',
  webhookEndpointSchema,
);

export default WebhookEndpoint;
