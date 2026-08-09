import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import User from '@/models/User';
import DietPlan from '@/models/DietPlan';
import WorkoutPlan from '@/models/WorkoutPlan';
import { AIUsageLog } from '@/models/AIUsageLog';
import Habit from '@/models/Habit';

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();

    const [totalUsers, activeUsers, totalDietPlans, totalWorkoutPlans, aiUsageLogs] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ status: 'active' }),
      DietPlan.countDocuments(),
      WorkoutPlan.countDocuments(),
      AIUsageLog.aggregate([
        {
          $group: {
            _id: null,
            totalTokens: { $sum: '$tokensUsed' },
            avgLatency: { $avg: '$latencyMs' },
            totalRequests: { $sum: 1 },
          },
        },
      ]),
    ]);

    const stats = aiUsageLogs[0] || { totalTokens: 0, avgLatency: 0, totalRequests: 0 };

    // DAU (Daily Active Users in last 24h)
    const last24h = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const dau = await User.countDocuments({ lastLoginAt: { $gte: last24h } });

    // WAU (Weekly Active Users in last 7d)
    const last7d = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const wau = await User.countDocuments({ lastLoginAt: { $gte: last7d } });

    return NextResponse.json({
      success: true,
      analytics: {
        totalUsers,
        activeUsers,
        dau,
        wau,
        totalDietPlans,
        totalWorkoutPlans,
        aiMetrics: {
          totalTokens: stats.totalTokens,
          avgLatencyMs: Math.round(stats.avgLatency),
          totalRequests: stats.totalRequests,
        },
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch admin analytics' }, { status: 403 });
  }
}
