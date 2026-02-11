import { getInviteeSession } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { inviteeId: string } }
) {
  try {
    const session = await getInviteeSession(params.inviteeId);

    if (!session) {
      return NextResponse.json(
        { error: 'Invitee not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ session });
  } catch (error) {
    console.error('[v0] Get invitee session error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
