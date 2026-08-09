import { z } from 'zod';

export const SignupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const LoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const OnboardingSchema = z.object({
  age: z.number().min(10).max(120),
  gender: z.enum(['male', 'female', 'other']),
  heightCm: z.number().min(50).max(250),
  weightKg: z.number().min(20).max(300),
  activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active', 'very_active']),
  fitnessGoal: z.enum(['weight_loss', 'muscle_gain', 'maintenance', 'recomposition']),
  dietaryRestrictions: z.array(z.string()).default([]),
  allergies: z.array(z.string()).default([]),
  workoutEnvironment: z.enum(['home', 'gym', 'hybrid']).default('gym'),
});

export const BodyUploadSchema = z.object({
  frontImage: z.string().min(1, 'Front angle photo is required'),
  backImage: z.string().min(1, 'Back angle photo is required'),
  leftImage: z.string().min(1, 'Left angle photo is required'),
  rightImage: z.string().min(1, 'Right angle photo is required'),
});

export const DietPlanSchema = z.object({
  dailyCalories: z.number(),
  macros: z.object({
    protein: z.number(),
    carbs: z.number(),
    fat: z.number(),
  }),
  meals: z.array(
    z.object({
      name: z.string(),
      time: z.string(),
      calories: z.number(),
      protein: z.number(),
      carbs: z.number(),
      fat: z.number(),
      ingredients: z.array(z.string()),
      instructions: z.string(),
    })
  ),
  notes: z.string().optional(),
});

export const WorkoutPlanSchema = z.object({
  weeklySplit: z.string(),
  workoutType: z.enum(['home', 'gym']),
  days: z.array(
    z.object({
      dayName: z.string(),
      targetFocus: z.string(),
      exercises: z.array(
        z.object({
          name: z.string(),
          sets: z.number(),
          reps: z.string(),
          restSeconds: z.number(),
          instructions: z.string(),
        })
      ),
    })
  ),
  notes: z.string().optional(),
});

export const HabitRecordSchema = z.object({
  mealsCompleted: z.number().min(0).max(6),
  waterMl: z.number().min(0),
  workoutDone: z.boolean(),
  sleepHours: z.number().min(0).max(24),
  date: z.string(),
});

export const ProgressRecordSchema = z.object({
  weightKg: z.number().min(20).max(300),
  notes: z.string().optional(),
  photoUrl: z.string().optional(),
});

export const ChatMessageSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty'),
  conversationId: z.string().optional(),
});

export const AdminUserStatusSchema = z.object({
  userId: z.string(),
  status: z.enum(['active', 'suspended', 'banned']),
});

export const AdminPromptTemplateSchema = z.object({
  name: z.string(),
  targetAction: z.enum(['diet', 'workout', 'body_analysis', 'chat', 'progress_insight']),
  templateText: z.string().min(10),
});
