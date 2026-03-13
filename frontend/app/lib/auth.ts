import { jwtVerify } from 'jose';
import { NextRequest } from 'next/server';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'super-secret-jwt-key'
);

interface TokenPayload {
  id: string;
  username: string;
  role: 'admin' | 'public';
}

export async function verifyToken(token: string): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const role = payload.role === 'admin' || payload.role === 'public'
      ? (payload.role as 'admin' | 'public')
      : null;
    if (!role) return null;

    return {
      id: (payload.id as string) || (payload.userId as string) || '',
      username: (payload.username as string) || '',
      role,
    };
  } catch {
    return null;
  }
}

export async function getUserFromCookie(request: NextRequest): Promise<TokenPayload | null> {
  const token = request.cookies.get('authToken')?.value;
  if (!token) return null;
  return verifyToken(token);
}
