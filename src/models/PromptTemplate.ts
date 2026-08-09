import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPromptTemplate extends Document {
  name: string;
  targetAction: 'diet' | 'workout' | 'body_analysis' | 'chat' | 'progress_insight';
  templateText: string;
  version: number;
  isActive: boolean;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const PromptTemplateSchema = new Schema<IPromptTemplate>(
  {
    name: { type: String, required: true },
    targetAction: {
      type: String,
      enum: ['diet', 'workout', 'body_analysis', 'chat', 'progress_insight'],
      required: true,
      index: true,
    },
    templateText: { type: String, required: true },
    version: { type: Number, default: 1 },
    isActive: { type: Boolean, default: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

const PromptTemplate: Model<IPromptTemplate> =
  mongoose.models.PromptTemplate || mongoose.model<IPromptTemplate>('PromptTemplate', PromptTemplateSchema);
export default PromptTemplate;
