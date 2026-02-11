import { getFeedback, submitFeedback } from '@/lib/db';
import { getUserIdFromCookie } from '@/lib/auth';
import { getIO } from '@/lib/socket';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { campaignId: string } }
) {
  try {
    const userId = await getUserIdFromCookie();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const feedback = await getFeedback(params.campaignId);
    return NextResponse.json({ feedback });
  } catch (error) {
    console.error('[v0] Get feedback error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { campaignId: string } }
) {
  try {
    const { inviteeId, feedbackText } = await request.json();

    if (!inviteeId || !feedbackText) {
      return NextResponse.json(
        { error: 'Invitee ID and feedback are required' },
        { status: 400 }
      );
    }

    const feedback = await submitFeedback(inviteeId, params.campaignId, feedbackText);

    // Emit real-time update via Socket.IO
    const io = getIO();
    if (io) {
      io.to(`campaign:${params.campaignId}`).emit('new-feedback', feedback);
    }

    return NextResponse.json({ feedback }, { status: 201 });
  } catch (error) {
    console.error('[v0] Submit feedback error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
