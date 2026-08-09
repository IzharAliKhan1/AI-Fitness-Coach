import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAIUsageLog {
  provider: string;
  model: string;
  requestType: string;
  tokensUsed: number;
  latencyMs: number;
  userId?: mongoose.Types.ObjectId;
  promptVersion?: number;
  success: boolean;
  errorMessage?: string;
  createdAt?: Date;
}

const AIUsageLogSchema = new Schema<IAIUsageLog>(
  {
    provider: { type: String, required: true },
    model: { type: String, required: true },
    requestType: { type: String, required: true, index: true },
    tokensUsed: { type: Number, default: 0 },
    latencyMs: { type: Number, default: 0 },
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    promptVersion: Number,
    success: { type: Boolean, default: true },
    errorMessage: String,
  },
  { timestamps: true }
);

export const AIUsageLog: Model<IAIUsageLog> =
  mongoose.models.AIUsageLog || mongoose.model<IAIUsageLog>('AIUsageLog', AIUsageLogSchema);

export interface IAdminLog extends Document {
  adminId: mongoose.Types.ObjectId;
  action: string;
  targetResource: string;
  details?: any;
  createdAt: Date;
}

const AdminLogSchema = new Schema<IAdminLog>(
  {
    adminId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    action: { type: String, required: true },
    targetResource: { type: String, required: true },
    details: Schema.Types.Mixed,
  },
  { timestamps: true }
);

export const AdminLog: Model<IAdminLog> =
  mongoose.models.AdminLog || mongoose.model<IAdminLog>('AdminLog', AdminLogSchema);

export interface IModerationReport extends Document {
  type: 'image' | 'chat';
  resourceId: string;
  userId: mongoose.Types.ObjectId;
  flaggedReason: string;
  status: 'pending' | 'approved' | 'rejected';
  reviewedBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ModerationReportSchema = new Schema<IModerationReport>(
  {
    type: { type: String, enum: ['image', 'chat'], required: true, index: true },
    resourceId: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    flaggedReason: { type: String, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
    reviewedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const ModerationReport: Model<IModerationReport> =
  mongoose.models.ModerationReport || mongoose.model<IModerationReport>('ModerationReport', ModerationReportSchema);
