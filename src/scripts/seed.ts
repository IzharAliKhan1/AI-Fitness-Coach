/// <reference types="node" />

import { connectDB } from '../lib/db/connect';
import User from '../models/User';
import PromptTemplate from '../models/PromptTemplate';
import Goal from '../models/Goal';
import DietPlan from '../models/DietPlan';
import WorkoutPlan from '../models/WorkoutPlan';
import Habit from '../models/Habit';
import Progress from '../models/Progress';
import { AdminLog, AIUsageLog } from '../models/AIUsageLog';
import { hashPassword } from '../lib/auth/jwt';

async function seed() {
  console.log('🌱 Starting MongoDB database seeding...');
  await connectDB();

  // Clear existing collections
  await User.deleteMany({});
  await PromptTemplate.deleteMany({});
  await Goal.deleteMany({});
  await DietPlan.deleteMany({});
  await WorkoutPlan.deleteMany({});
  await Habit.deleteMany({});
  await Progress.deleteMany({});
  await AdminLog.deleteMany({});
  await AIUsageLog.deleteMany({});

  console.log('Creating Admin account...');
  const adminEmail = String(process.env.ADMIN_EMAIL || 'admin@aifitness.com');
  const adminPass = String(process.env.ADMIN_PASSWORD || 'AdminPassword123!');
  const adminPasswordHash = await hashPassword(adminPass);

  const admin = await User.create({
    name: 'System Admin',
    email: adminEmail,
    passwordHash: adminPasswordHash,
    role: 'ADMIN' as const,
    status: 'active' as const,
    onboardingCompleted: true,
  });

  console.log('Creating Sample Regular User...');
  const userPasswordHash = await hashPassword('UserPassword123!');
  const sampleUser = await User.create({
    name: 'Alex Johnson',
    email: 'user@example.com',
    passwordHash: userPasswordHash,
    role: 'USER' as const,
    status: 'active' as const,
    onboardingCompleted: true,
    profile: {
      age: 28,
      gender: 'male' as const,
      heightCm: 180,
      weightKg: 78,
      activityLevel: 'moderate',
      fitnessGoal: 'muscle_gain',
      workoutEnvironment: 'gym',
    },
  });

  console.log('Creating Default Prompt Templates...');
  await PromptTemplate.create([
    {
      name: 'Standard AI Diet Generation Prompt',
      targetAction: 'diet' as const,
      templateText: 'You are an expert nutritionist. Generate a daily meal plan based on user calories and macros.',
      version: 1,
      isActive: true,
      createdBy: admin._id as any,
    },
    {
      name: 'Hypertrophy Workout Split Prompt',
      targetAction: 'workout' as const,
      templateText: 'You are a strength coach. Design a 4-day workout split considering equipment availability.',
      version: 1,
      isActive: true,
      createdBy: admin._id as any,
    },
  ]);

  console.log('Creating Initial Diet & Workout Plans...');
  await DietPlan.create({
    userId: sampleUser._id as any,
    version: 1,
    dailyCalories: 2600,
    macros: { protein: 180, carbs: 280, fat: 70 },
    meals: [
      {
        name: 'High-Protein Breakfast',
        time: '8:00 AM',
        calories: 650,
        protein: 45,
        carbs: 70,
        fat: 18,
        ingredients: ['Eggs (4)', 'Whole Wheat Bread (2 slices)', 'Avocado (50g)'],
        instructions: 'Scramble eggs with olive oil and serve with toasted bread and sliced avocado.',
      },
    ],
  });

  await WorkoutPlan.create({
    userId: sampleUser._id as any,
    version: 1,
    weeklySplit: '4-Day Hypertrophy Split',
    workoutType: 'gym' as const,
    days: [
      {
        dayName: 'Day 1: Chest & Triceps',
        targetFocus: 'Push Muscles',
        exercises: [
          { name: 'Barbell Bench Press', sets: 4, reps: '8-10', restSeconds: 90, instructions: 'Touch chest lightly.' },
        ],
      },
    ],
  });

  console.log('Creating Habit & Streak Data...');
  const today = new Date().toISOString().split('T')[0];
  await Habit.create({
    userId: sampleUser._id as any,
    date: today,
    mealsCompleted: 3,
    waterMl: 2500,
    workoutDone: true,
    sleepHours: 8,
    streakCount: 5,
  });

  console.log('Creating Progress Record...');
  await Progress.create({
    userId: sampleUser._id as any,
    weightKg: 78.2,
    notes: 'Feeling energized, weights increasing smoothly.',
    aiInsight: 'Muscle mass building on track. Maintain protein intake above 170g daily.',
  });

  console.log('Creating Initial System Admin Audit Log...');
  await AdminLog.create({
    adminId: admin._id as any,
    action: 'SEED_DATABASE_INITIALIZATION',
    targetResource: 'Database:System',
    details: { message: 'Database initialized with default admin credentials and seed data.' },
  });

  console.log('✅ Seeding completed successfully!');
  console.log(`🔑 Admin Credentials: ${adminEmail} / ${adminPass}`);
  console.log(`🔑 User Credentials: sampleUser@example.com / UserPassword123!`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seeding error:', err);
  process.exit(1);
});
