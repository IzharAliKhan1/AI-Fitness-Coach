import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import Habit from '@/models/Habit';
import { HabitRecordSchema } from '@/lib/validation/schemas';

export async function GET() {
  try {
    const session = await requireAuth();
    await connectDB();

    const today = new Date().toISOString().split('T')[0];
    let habit = await Habit.findOne({ userId: session.userId, date: today });

    if (!habit) {
      // Create empty record for today if not existing
      habit = await Habit.create({
        userId: session.userId,
        date: today,
        mealsCompleted: 0,
        waterMl: 0,
        workoutDone: false,
        sleepHours: 0,
        streakCount: 0,
      });
    }

    const history = await Habit.find({ userId: session.userId }).sort({ date: -1 }).limit(30);

    return NextResponse.json({ success: true, todayHabit: habit, history });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch habits' }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await requireAuth();
    const body = await req.json();
    const parsed = HabitRecordSchema.parse(body);

    await connectDB();

    // Check yesterday's streak
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const yesterdayHabit = await Habit.findOne({ userId: session.userId, date: yesterday });
    const prevStreak = yesterdayHabit ? yesterdayHabit.streakCount : 0;

    const isCompletedDay = parsed.workoutDone || parsed.mealsCompleted >= 3;
    const streakCount = isCompletedDay ? prevStreak + 1 : prevStreak;

    const updatedHabit = await Habit.findOneAndUpdate(
      { userId: session.userId, date: parsed.date },
      {
        mealsCompleted: parsed.mealsCompleted,
        waterMl: parsed.waterMl,
        workoutDone: parsed.workoutDone,
        sleepHours: parsed.sleepHours,
        streakCount,
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, habit: updatedHabit });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update habit' }, { status: 400 });
  }
}
