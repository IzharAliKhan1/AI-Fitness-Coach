import { connectDB } from '../db/connect';
import User from '@/models/User';
import Goal from '@/models/Goal';
import DietPlan from '@/models/DietPlan';
import WorkoutPlan from '@/models/WorkoutPlan';
import Habit from '@/models/Habit';
import Progress from '@/models/Progress';

export interface UserRAGContext {
  user: {
    id: string;
    name: string;
    email: string;
    profile?: any;
  };
  goal?: string;
  activeDietPlan?: any;
  activeWorkoutPlan?: any;
  recentHabits?: any[];
  streakDays?: number;
  latestProgress?: any;
}

export async function getUserRAGContext(userId: string): Promise<UserRAGContext> {
  await connectDB();

  const user = await User.findById(userId).lean();
  if (!user) {
    throw new Error('User not found');
  }

  const [goalRecord, dietPlan, workoutPlan, recentHabits, latestProgress] = await Promise.all([
    Goal.findOne({ userId }).sort({ createdAt: -1 }).lean(),
    DietPlan.findOne({ userId }).sort({ createdAt: -1 }).lean(),
    WorkoutPlan.findOne({ userId }).sort({ createdAt: -1 }).lean(),
    Habit.find({ userId }).sort({ date: -1 }).limit(7).lean(),
    Progress.findOne({ userId }).sort({ createdAt: -1 }).lean(),
  ]);

  // Calculate habit streak
  let streakDays = 0;
  if (recentHabits && recentHabits.length > 0) {
    for (const habit of recentHabits) {
      if (habit.workoutDone || habit.mealsCompleted >= 3) {
        streakDays++;
      } else {
        break;
      }
    }
  }

  return {
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      profile: user.profile,
    },
    goal: goalRecord?.goal || user.profile?.fitnessGoal || 'maintenance',
    activeDietPlan: dietPlan ? { dailyCalories: dietPlan.dailyCalories, macros: dietPlan.macros } : null,
    activeWorkoutPlan: workoutPlan ? { weeklySplit: workoutPlan.weeklySplit, type: workoutPlan.workoutType } : null,
    recentHabits,
    streakDays,
    latestProgress: latestProgress ? { weightKg: latestProgress.weightKg, createdAt: latestProgress.createdAt } : null,
  };
}
