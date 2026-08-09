import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import User from '@/models/User';
import Goal from '@/models/Goal';
import { OnboardingSchema } from '@/lib/validation/schemas';
import { aiProvider } from '@/lib/ai/provider';
import DietPlan from '@/models/DietPlan';
import WorkoutPlan from '@/models/WorkoutPlan';

export async function POST(req: Request) {
  try {
    const session = await requireAuth();
    const body = await req.json();
    const parsed = OnboardingSchema.parse(body);

    await connectDB();

    const user = await User.findById(session.userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    user.profile = {
      age: parsed.age,
      gender: parsed.gender,
      heightCm: parsed.heightCm,
      weightKg: parsed.weightKg,
      activityLevel: parsed.activityLevel,
      fitnessGoal: parsed.fitnessGoal,
      dietaryRestrictions: parsed.dietaryRestrictions,
      allergies: parsed.allergies,
      workoutEnvironment: parsed.workoutEnvironment,
    };
    user.onboardingCompleted = true;
    await user.save();

    await Goal.create({
      userId: user._id,
      goal: parsed.fitnessGoal,
      targetWeightKg: parsed.weightKg,
      status: 'active',
    });

    // Auto-generate initial Diet & Workout plans using AI abstraction
    const dietData = await aiProvider.generateDietPlan(user.profile);
    const workoutData = await aiProvider.generateWorkoutPlan(user.profile);

    await DietPlan.create({
      userId: user._id,
      version: 1,
      ...dietData,
    });

    await WorkoutPlan.create({
      userId: user._id,
      version: 1,
      ...workoutData,
    });

    return NextResponse.json({
      success: true,
      message: 'Onboarding completed successfully and AI plans generated!',
      user: {
        id: user._id,
        onboardingCompleted: true,
        profile: user.profile,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Onboarding failed' }, { status: 400 });
  }
}
