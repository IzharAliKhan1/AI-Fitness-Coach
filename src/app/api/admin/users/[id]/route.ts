import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import User from '@/models/User';
import { AdminLog } from '@/models/AIUsageLog';

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const adminSession = await requireAdmin();
    const body = await req.json();
    const { status, role } = body;

    await connectDB();

    const user = await User.findById(params.id);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const previousStatus = user.status;
    if (status) user.status = status;
    if (role) user.role = role;

    await user.save();

    // Log admin action
    await AdminLog.create({
      adminId: adminSession.userId,
      action: 'UPDATE_USER_STATUS',
      targetResource: `User:${user._id}`,
      details: { previousStatus, newStatus: user.status, role: user.role },
    });

    return NextResponse.json({ success: true, user });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update user' }, { status: 400 });
  }
}
