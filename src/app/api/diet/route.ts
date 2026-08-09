import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import User from '@/models/User';
import DietPlan from '@/models/DietPlan';
import { aiProvider } from '@/lib/ai/provider';

export async function POST() {
  try {
    const session = await requireAuth();
    await connectDB();

    const user = await User.findById(session.userId);
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const latestPlan = await DietPlan.findOne({ userId: user._id }).sort({ version: -1 });
    const nextVersion = latestPlan ? latestPlan.version + 1 : 1;

    const generatedDiet = await aiProvider.generateDietPlan(user.profile || {});

    const newPlan = await DietPlan.create({
      userId: user._id,
      version: nextVersion,
      ...generatedDiet,
    });

    return NextResponse.json({ success: true, dietPlan: newPlan });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to generate diet plan' }, { status: 400 });
  }
}

export async function GET() {
  try {
    const session = await requireAuth();
    await connectDB();

    const plan = await DietPlan.findOne({ userId: session.userId }).sort({ createdAt: -1 });
    const history = await DietPlan.find({ userId: session.userId }).sort({ createdAt: -1 }).limit(5);

    return NextResponse.json({ success: true, activePlan: plan, history });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch diet plan' }, { status: 400 });
  }
}
