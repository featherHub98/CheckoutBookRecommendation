import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/app/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('authToken')?.value;
    const user = token ? await verifyToken(token) : null;

    if (!token || !user) {
      return NextResponse.json({ isAuthenticated: false }, { status: 200 });
    }

    return NextResponse.json(
      {
        isAuthenticated: true,
        role: user.role,
        userId: user.id,
        username: user.username,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error checking auth:', error);
    return NextResponse.json(
      { isAuthenticated: false },
      { status: 200 }
    );
  }
}
