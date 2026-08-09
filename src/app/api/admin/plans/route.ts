import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import DietPlan from '@/models/DietPlan';
import WorkoutPlan from '@/models/WorkoutPlan';
import { AdminLog } from '@/models/AIUsageLog';

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();

    const dietPlans = await DietPlan.find().populate('userId', 'name email').sort({ createdAt: -1 }).limit(30);
    const workoutPlans = await WorkoutPlan.find().populate('userId', 'name email').sort({ createdAt: -1 }).limit(30);

    return NextResponse.json({ success: true, dietPlans, workoutPlans });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch plans' }, { status: 403 });
  }
}

export async function PATCH(req: Request) {
  try {
    const adminSession = await requireAdmin();
    const body = await req.json();
    const { planType, planId, updatedData, reason } = body;

    await connectDB();

    if (planType === 'diet') {
      const plan = await DietPlan.findById(planId);
      if (!plan) return NextResponse.json({ error: 'Diet plan not found' }, { status: 404 });

      const originalPlan = plan.toObject();
      Object.assign(plan, updatedData, {
        isCustomAdminOverride: true,
        adminOverrideReason: reason || 'Manual Admin Adjustments',
      });
      await plan.save();

      await AdminLog.create({
        adminId: adminSession.userId,
        action: 'ADMIN_OVERRIDE_DIET_PLAN',
        targetResource: `DietPlan:${plan._id}`,
        details: { originalPlan, updatedPlan: plan, reason },
      });

      return NextResponse.json({ success: true, plan });
    } else if (planType === 'workout') {
      const plan = await WorkoutPlan.findById(planId);
      if (!plan) return NextResponse.json({ error: 'Workout plan not found' }, { status: 404 });

      const originalPlan = plan.toObject();
      Object.assign(plan, updatedData, {
        isCustomAdminOverride: true,
        adminOverrideReason: reason || 'Manual Admin Adjustments',
      });
      await plan.save();

      await AdminLog.create({
        adminId: adminSession.userId,
        action: 'ADMIN_OVERRIDE_WORKOUT_PLAN',
        targetResource: `WorkoutPlan:${plan._id}`,
        details: { originalPlan, updatedPlan: plan, reason },
      });

      return NextResponse.json({ success: true, plan });
    }

    return NextResponse.json({ error: 'Invalid planType specified' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Plan override failed' }, { status: 400 });
  }
}
