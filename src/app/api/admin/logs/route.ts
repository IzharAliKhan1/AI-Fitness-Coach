import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import { AdminLog, AIUsageLog } from '@/models/AIUsageLog';

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();

    const [adminLogs, aiLogs] = await Promise.all([
      AdminLog.find().populate('adminId', 'name email').sort({ createdAt: -1 }).limit(50),
      AIUsageLog.find().populate('userId', 'name email').sort({ createdAt: -1 }).limit(50),
    ]);

    return NextResponse.json({ success: true, adminLogs, aiLogs });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch logs' }, { status: 403 });
  }
}
