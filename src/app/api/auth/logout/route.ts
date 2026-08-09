import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Logged out successfully' });
  const cookieName = process.env.AUTH_COOKIE_NAME || 'ai_fitness_session';
  response.cookies.delete(cookieName);
  return response;
}
