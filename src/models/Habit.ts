import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IHabit extends Document {
  userId: mongoose.Types.ObjectId;
  date: string; // YYYY-MM-DD
  mealsCompleted: number;
  waterMl: number;
  workoutDone: boolean;
  sleepHours: number;
  streakCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const HabitSchema = new Schema<IHabit>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    date: { type: String, required: true, index: true },
    mealsCompleted: { type: Number, default: 0 },
    waterMl: { type: Number, default: 0 },
    workoutDone: { type: Boolean, default: false },
    sleepHours: { type: Number, default: 0 },
    streakCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

HabitSchema.index({ userId: 1, date: 1 }, { unique: true });

const Habit: Model<IHabit> = mongoose.models.Habit || mongoose.model<IHabit>('Habit', HabitSchema);
export default Habit;
