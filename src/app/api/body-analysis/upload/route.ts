import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth/guards';
import { BodyUploadSchema } from '@/lib/validation/schemas';
import { storageProvider } from '@/lib/storage/storage';
import { analyzeFourViewBodyImages } from '@/lib/vision/pose-analysis';
import { connectDB } from '@/lib/db/connect';
import BodyAnalysis from '@/models/BodyAnalysis';

export async function POST(req: Request) {
  try {
    const session = await requireAuth();
    const body = await req.json();
    const parsed = BodyUploadSchema.parse(body);

    // Save base64 images into storage provider
    const [frontUrl, backUrl, leftUrl, rightUrl] = await Promise.all([
      storageProvider.uploadFile(parsed.frontImage, 'front.jpg'),
      storageProvider.uploadFile(parsed.backImage, 'back.jpg'),
      storageProvider.uploadFile(parsed.leftImage, 'left.jpg'),
      storageProvider.uploadFile(parsed.rightImage, 'right.jpg'),
    ]);

    const visionResults = await analyzeFourViewBodyImages({
      front: frontUrl,
      back: backUrl,
      left: leftUrl,
      right: rightUrl,
    });

    await connectDB();

    const analysis = await BodyAnalysis.create({
      userId: session.userId,
      images: {
        front: frontUrl,
        back: backUrl,
        left: leftUrl,
        right: rightUrl,
      },
      status: 'completed',
      landmarks: visionResults.landmarks,
      postureResults: visionResults.postureResults,
      estimatedMetrics: visionResults.estimatedMetrics,
      confidenceScore: visionResults.confidenceScore,
    });

    return NextResponse.json({
      success: true,
      analysis,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Body upload and analysis failed' }, { status: 400 });
  }
}
