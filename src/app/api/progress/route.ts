import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import Progress from '@/models/Progress';
import { ProgressRecordSchema } from '@/lib/validation/schemas';
import { storageProvider } from '@/lib/storage/storage';

export async function GET() {
  try {
    const session = await requireAuth();
    await connectDB();

    const progressRecords = await Progress.find({ userId: session.userId }).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, records: progressRecords });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch progress logs' }, { status: 400 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await requireAuth();
    const body = await req.json();
    const parsed = ProgressRecordSchema.parse(body);

    await connectDB();

    let uploadedPhotoUrl: string | undefined;
    if (parsed.photoUrl && parsed.photoUrl.startsWith('data:image')) {
      uploadedPhotoUrl = await storageProvider.uploadFile(parsed.photoUrl, 'progress.jpg');
    }

    const previousRecord = await Progress.findOne({ userId: session.userId }).sort({ createdAt: -1 });
    let aiInsight = 'First progress log recorded! Keep tracking weekly to analyze your transformation.';

    if (previousRecord) {
      const diff = parsed.weightKg - previousRecord.weightKg;
      if (diff < 0) {
        aiInsight = `You lost ${Math.abs(diff).toFixed(1)} kg since your last log! Excellent progress. Keep up your nutrition and workouts.`;
      } else if (diff > 0) {
        aiInsight = `Weight increased by ${diff.toFixed(1)} kg. If muscle gain is your goal, great job! Ensure your diet matches your targets.`;
      } else {
        aiInsight = `Weight remained stable. Consistency is key to long-term body composition changes!`;
      }
    }

    const record = await Progress.create({
      userId: session.userId,
      weightKg: parsed.weightKg,
      photoUrl: uploadedPhotoUrl || parsed.photoUrl,
      notes: parsed.notes,
      aiInsight,
    });

    return NextResponse.json({ success: true, progress: record });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to record progress' }, { status: 400 });
  }
}
