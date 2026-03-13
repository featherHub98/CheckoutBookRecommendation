import { NextRequest, NextResponse } from 'next/server';
import { getUserFromCookie } from '@/app/lib/auth';

const GATEWAY_URL = process.env.GATEWAY_URL || 'http://localhost:8080';

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const bookId = url.searchParams.get('bookId');
    const userId = url.searchParams.get('userId');
    const page = url.searchParams.get('page') || '1';
    const limit = url.searchParams.get('limit') || '10';

    let endpoint: string;
    if (bookId) {
      endpoint = `${GATEWAY_URL}/api/reviews/book/${bookId}?page=${page}&limit=${limit}`;
    } else if (userId) {
      endpoint = `${GATEWAY_URL}/api/reviews/user/${userId}?page=${page}&limit=${limit}`;
    } else {
      return NextResponse.json({ error: 'bookId or userId required' }, { status: 400 });
    }

    const response = await fetch(endpoint);
    const data = await response.json();
    return NextResponse.json(data, { status: response.ok ? 200 : response.status });
  } catch (error) {
    console.error('Reviews GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromCookie(request);
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await request.json();
    const payload = {
      ...body,
      userId: user.id,
      username: user.username,
    };

    const response = await fetch(`${GATEWAY_URL}/api/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Reviews POST error:', error);
    return NextResponse.json({ error: 'Failed to create review' }, { status: 500 });
  }
}
