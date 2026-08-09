import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import User from '@/models/User';
import { ChatConversation, ChatMessage } from '@/models/ChatConversation';
import Habit from '@/models/Habit';
import Progress from '@/models/Progress';
import DietPlan from '@/models/DietPlan';
import WorkoutPlan from '@/models/WorkoutPlan';

export async function GET() {
  try {
    const session = await requireAuth();
    await connectDB();

    const user = await User.findById(session.userId).select('-passwordHash');
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Fetch Chat Conversations with messages
    const conversations = await ChatConversation.find({ userId: session.userId })
      .sort({ updatedAt: -1 })
      .limit(10)
      .lean();

    const conversationIds = conversations.map((c) => c._id);
    const messages = await ChatMessage.find({ conversationId: { $in: conversationIds } })
      .sort({ createdAt: 1 })
      .lean();

    const conversationsWithMessages = conversations.map((conv) => ({
      ...conv,
      messages: messages.filter((msg) => msg.conversationId.toString() === conv._id.toString()),
    }));

    // Fetch Habit History
    const habits = await Habit.find({ userId: session.userId })
      .sort({ date: -1 })
      .limit(30)
      .lean();

    // Fetch Progress History
    const progressLogs = await Progress.find({ userId: session.userId })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    // Fetch Active Plans
    const activeDietPlan = await DietPlan.findOne({ userId: session.userId, isActive: true }).lean();
    const activeWorkoutPlan = await WorkoutPlan.findOne({ userId: session.userId, isActive: true }).lean();

    return NextResponse.json({
      success: true,
      user,
      history: {
        conversations: conversationsWithMessages,
        habits,
        progressLogs,
        dietPlan: activeDietPlan,
        workoutPlan: activeWorkoutPlan,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch user profile' }, { status: 401 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await requireAuth();
    const body = await req.json();

    await connectDB();

    const user = await User.findById(session.userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (body.name) user.name = body.name;

    user.profile = {
      ...user.profile,
      ...(body.avatarUrl !== undefined && { avatarUrl: body.avatarUrl }),
      ...(body.bio !== undefined && { bio: body.bio }),
      ...(body.age !== undefined && { age: Number(body.age) }),
      ...(body.gender && { gender: body.gender }),
      ...(body.heightCm !== undefined && { heightCm: Number(body.heightCm) }),
      ...(body.weightKg !== undefined && { weightKg: Number(body.weightKg) }),
      ...(body.activityLevel && { activityLevel: body.activityLevel }),
      ...(body.fitnessGoal && { fitnessGoal: body.fitnessGoal }),
      ...(body.workoutEnvironment && { workoutEnvironment: body.workoutEnvironment }),
      ...(body.dietaryRestrictions && { dietaryRestrictions: body.dietaryRestrictions }),
      ...(body.allergies && { allergies: body.allergies }),
    };

    await user.save();

    return NextResponse.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        onboardingCompleted: user.onboardingCompleted,
        profile: user.profile,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update profile' }, { status: 400 });
  }
}
