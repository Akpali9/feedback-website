import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;
    const campaignId = params.get('campaignId');
    const inviteeId = params.get('inviteeId');

    console.log('[v0] Twilio webhook called', { campaignId, inviteeId });

    // Return TwiML response for voice call
    const twiml = `
      <?xml version="1.0" encoding="UTF-8"?>
      <Response>
        <Gather numDigits="1" action="/api/twilio/gather" method="POST">
          <Say>Please press 1 if you can provide feedback, or 2 to try again later.</Say>
        </Gather>
        <Say>We didn't receive your input. Goodbye.</Say>
      </Response>
    `;

    return new NextResponse(twiml, {
      headers: { 'Content-Type': 'application/xml' },
    });
  } catch (error) {
    console.error('[v0] Webhook error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
