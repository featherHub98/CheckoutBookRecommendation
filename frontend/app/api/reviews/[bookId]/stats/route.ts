import { NextRequest, NextResponse } from 'next/server';

const GATEWAY_URL = process.env.GATEWAY_URL || 'http://localhost:8080';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ bookId: string }> }
) {
  try {
    const { bookId } = await params;
    const response = await fetch(`${GATEWAY_URL}/api/reviews/stats/${bookId}`);
    const data = await response.json();
    return NextResponse.json(data, { status: response.ok ? 200 : response.status });
  } catch (error) {
    console.error('Rating stats error:', error);
    return NextResponse.json({ error: 'Failed to fetch rating stats' }, { status: 500 });
  }
}
