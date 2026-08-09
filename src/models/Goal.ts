import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IGoal extends Document {
  userId: mongoose.Types.ObjectId;
  goal: 'weight_loss' | 'muscle_gain' | 'maintenance' | 'recomposition';
  targetWeightKg?: number;
  timeframeWeeks?: number;
  status: 'active' | 'achieved' | 'updated';
  createdAt: Date;
  updatedAt: Date;
}

const GoalSchema = new Schema<IGoal>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    goal: {
      type: String,
      enum: ['weight_loss', 'muscle_gain', 'maintenance', 'recomposition'],
      required: true,
    },
    targetWeightKg: Number,
    timeframeWeeks: Number,
    status: { type: String, enum: ['active', 'achieved', 'updated'], default: 'active' },
  },
  { timestamps: true }
);

const Goal: Model<IGoal> = mongoose.models.Goal || mongoose.model<IGoal>('Goal', GoalSchema);
export default Goal;
