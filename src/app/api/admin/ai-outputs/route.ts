import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import DietPlan from '@/models/DietPlan';
import WorkoutPlan from '@/models/WorkoutPlan';
import { ChatMessage } from '@/models/ChatConversation';

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();

    const [dietPlans, workoutPlans, chatMessages] = await Promise.all([
      DietPlan.find().populate('userId', 'name email').sort({ createdAt: -1 }).limit(20),
      WorkoutPlan.find().populate('userId', 'name email').sort({ createdAt: -1 }).limit(20),
      ChatMessage.find({ sender: 'assistant' }).sort({ createdAt: -1 }).limit(20),
    ]);

    return NextResponse.json({
      success: true,
      outputs: {
        dietPlans,
        workoutPlans,
        chatMessages,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch AI outputs' }, { status: 403 });
  }
}
