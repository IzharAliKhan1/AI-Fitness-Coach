import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import { ModerationReport } from '@/models/AIUsageLog';
import BodyAnalysis from '@/models/BodyAnalysis';

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();

    const reports = await ModerationReport.find().populate('userId', 'name email').sort({ createdAt: -1 });
    const bodyImages = await BodyAnalysis.find().populate('userId', 'name email').sort({ createdAt: -1 }).limit(20);

    return NextResponse.json({ success: true, reports, bodyImages });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch moderation items' }, { status: 403 });
  }
}

export async function POST(req: Request) {
  try {
    const adminSession = await requireAdmin();
    const body = await req.json();
    const { reportId, status } = body;

    await connectDB();

    const report = await ModerationReport.findById(reportId);
    if (!report) return NextResponse.json({ error: 'Report not found' }, { status: 404 });

    report.status = status;
    report.reviewedBy = adminSession.userId as any;
    await report.save();

    return NextResponse.json({ success: true, report });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Moderation update failed' }, { status: 400 });
  }
}
