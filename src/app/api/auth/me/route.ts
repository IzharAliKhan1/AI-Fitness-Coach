import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth/guards';
import { connectDB } from '@/lib/db/connect';
import User from '@/models/User';

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    await connectDB();
    const user = await User.findById(session.userId).select('-passwordHash');

    if (!user) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    return NextResponse.json({
      authenticated: true,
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
    return NextResponse.json({ authenticated: false, user: null, error: error.message });
  }
}
