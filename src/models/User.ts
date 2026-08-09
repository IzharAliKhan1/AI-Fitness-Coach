import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: 'USER' | 'ADMIN';
  status: 'active' | 'suspended' | 'banned';
  onboardingCompleted: boolean;
  profile?: {
    avatarUrl?: string;
    bio?: string;
    age?: number;
    gender?: 'male' | 'female' | 'other';
    heightCm?: number;
    weightKg?: number;
    activityLevel?: string;
    fitnessGoal?: string;
    dietaryRestrictions?: string[];
    allergies?: string[];
    workoutEnvironment?: string;
  };
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER', index: true },
    status: { type: String, enum: ['active', 'suspended', 'banned'], default: 'active', index: true },
    onboardingCompleted: { type: Boolean, default: false },
    profile: {
      avatarUrl: String,
      bio: String,
      age: Number,
      gender: String,
      heightCm: Number,
      weightKg: Number,
      activityLevel: String,
      fitnessGoal: String,
      dietaryRestrictions: [String],
      allergies: [String],
      workoutEnvironment: String,
    },
    lastLoginAt: Date,
  },
  { timestamps: true }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
export default User;
