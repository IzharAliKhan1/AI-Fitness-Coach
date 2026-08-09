import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IWorkoutPlan extends Document {
  userId: mongoose.Types.ObjectId;
  version: number;
  weeklySplit: string;
  workoutType: 'home' | 'gym';
  days: Array<{
    dayName: string;
    targetFocus: string;
    exercises: Array<{
      name: string;
      sets: number;
      reps: string;
      restSeconds: number;
      instructions: string;
    }>;
  }>;
  notes?: string;
  isCustomAdminOverride?: boolean;
  adminOverrideReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const WorkoutPlanSchema = new Schema<IWorkoutPlan>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    version: { type: Number, default: 1 },
    weeklySplit: { type: String, required: true },
    workoutType: { type: String, enum: ['home', 'gym'], default: 'gym' },
    days: [
      {
        dayName: String,
        targetFocus: String,
        exercises: [
          {
            name: String,
            sets: Number,
            reps: String,
            restSeconds: Number,
            instructions: String,
          },
        ],
      },
    ],
    notes: String,
    isCustomAdminOverride: { type: Boolean, default: false },
    adminOverrideReason: String,
  },
  { timestamps: true }
);

const WorkoutPlan: Model<IWorkoutPlan> =
  mongoose.models.WorkoutPlan || mongoose.model<IWorkoutPlan>('WorkoutPlan', WorkoutPlanSchema);
export default WorkoutPlan;
