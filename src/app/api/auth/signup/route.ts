import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/connect';
import User from '@/models/User';
import { SignupSchema } from '@/lib/validation/schemas';
import { hashPassword, signToken } from '@/lib/auth/jwt';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = SignupSchema.parse(body);

    await connectDB();

    const existing = await User.findOne({ email: parsed.email.toLowerCase() });
    if (existing) {
      return NextResponse.json({ error: 'Email is already registered' }, { status: 400 });
    }

    const hashedPassword = await hashPassword(parsed.password);
    const user = await User.create({
      name: parsed.name,
      email: parsed.email.toLowerCase(),
      passwordHash: hashedPassword,
      role: 'USER',
      status: 'active',
      onboardingCompleted: false,
    });

    const token = await signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        onboardingCompleted: user.onboardingCompleted,
      },
    });

    const cookieName = process.env.AUTH_COOKIE_NAME || 'ai_fitness_session';
    response.cookies.set(cookieName, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Signup failed' }, { status: 400 });
  }
}
