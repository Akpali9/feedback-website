import { createCallLog } from '@/lib/db';
import { makeCall, sendSMS } from '@/lib/twilio';
import { getUserIdFromCookie } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const userId = await getUserIdFromCookie();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { inviteeId, campaignId, phoneNumber, callType } = await request.json();

    if (!inviteeId || !campaignId || !phoneNumber || !callType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create call log
    const callLog = await createCallLog(inviteeId, campaignId, callType);

    // Send SMS with message
    if (callType === 'sms') {
      const smsMessage = `Hi! We'd like to get your feedback. Please reply with your thoughts. Thanks!`;
      await sendSMS(phoneNumber, smsMessage);
    } else if (callType === 'voice') {
      // Make actual call
      await makeCall(phoneNumber, campaignId, inviteeId);
    }

    return NextResponse.json({ callLog }, { status: 201 });
  } catch (error) {
    console.error('[v0] Call error:', error);
    return NextResponse.json(
      { error: 'Failed to initiate call' },
      { status: 500 }
    );
  }
}
