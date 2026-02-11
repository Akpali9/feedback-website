import { NextRequest, NextResponse } from 'next/server';
import { initializeSocket } from '@/lib/socket';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  return NextResponse.json({ message: 'Socket.IO endpoint' });
}
