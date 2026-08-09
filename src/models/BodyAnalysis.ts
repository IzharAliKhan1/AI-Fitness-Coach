import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBodyAnalysis extends Document {
  userId: mongoose.Types.ObjectId;
  images: {
    front: string;
    back: string;
    left: string;
    right: string;
  };
  status: 'pending' | 'processing' | 'completed' | 'failed';
  landmarks?: any;
  postureResults?: any;
  estimatedMetrics?: {
    estimatedBodyFatPercentage?: number;
    postureScore?: number;
    bodySymmetryScore?: number;
  };
  confidenceScore?: number;
  createdAt: Date;
  updatedAt: Date;
}

const BodyAnalysisSchema = new Schema<IBodyAnalysis>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    images: {
      front: { type: String, required: true },
      back: { type: String, required: true },
      left: { type: String, required: true },
      right: { type: String, required: true },
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'],
      default: 'completed',
      index: true,
    },
    landmarks: Schema.Types.Mixed,
    postureResults: Schema.Types.Mixed,
    estimatedMetrics: {
      estimatedBodyFatPercentage: Number,
      postureScore: Number,
      bodySymmetryScore: Number,
    },
    confidenceScore: Number,
  },
  { timestamps: true }
);

const BodyAnalysis: Model<IBodyAnalysis> =
  mongoose.models.BodyAnalysis || mongoose.model<IBodyAnalysis>('BodyAnalysis', BodyAnalysisSchema);
export default BodyAnalysis;
