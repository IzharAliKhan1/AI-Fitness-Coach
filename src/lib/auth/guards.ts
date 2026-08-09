import { cookies } from 'next/headers';
import { verifyToken, JWTPayload } from './jwt';

const COOKIE_NAME = process.env.AUTH_COOKIE_NAME || 'ai_fitness_session';

export async function getSession(): Promise<JWTPayload | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function requireAuth(): Promise<JWTPayload> {
  const session = await getSession();
  if (!session) {
    throw new Error('Unauthorized: Authentication required');
  }
  return session;
}

export async function requireUser(): Promise<JWTPayload> {
  const session = await requireAuth();
  if (session.role !== 'USER' && session.role !== 'ADMIN') {
    throw new Error('Forbidden: User access required');
  }
  return session;
}

export async function requireAdmin(): Promise<JWTPayload> {
  const session = await requireAuth();
  if (session.role !== 'ADMIN') {
    throw new Error('Forbidden: Admin privilege required');
  }
  return session;
}
