import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IDietPlan extends Document {
  userId: mongoose.Types.ObjectId;
  version: number;
  dailyCalories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
  meals: Array<{
    name: string;
    time: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    ingredients: string[];
    instructions: string;
  }>;
  notes?: string;
  isCustomAdminOverride?: boolean;
  adminOverrideReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

const DietPlanSchema = new Schema<IDietPlan>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    version: { type: Number, default: 1 },
    dailyCalories: { type: Number, required: true },
    macros: {
      protein: { type: Number, required: true },
      carbs: { type: Number, required: true },
      fat: { type: Number, required: true },
    },
    meals: [
      {
        name: String,
        time: String,
        calories: Number,
        protein: Number,
        carbs: Number,
        fat: Number,
        ingredients: [String],
        instructions: String,
      },
    ],
    notes: String,
    isCustomAdminOverride: { type: Boolean, default: false },
    adminOverrideReason: String,
  },
  { timestamps: true }
);

const DietPlan: Model<IDietPlan> = mongoose.models.DietPlan || mongoose.model<IDietPlan>('DietPlan', DietPlanSchema);
export default DietPlan;
