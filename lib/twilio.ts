const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const phoneNumber = process.env.TWILIO_PHONE_NUMBER;

if (!accountSid || !authToken || !phoneNumber) {
  console.warn('[v0] Twilio credentials not configured');
}

const client = accountSid && authToken ? twilio(accountSid, authToken) : null;

export async function sendSMS(toNumber: string, message: string) {
  if (!client) {
    console.error('[v0] Twilio not configured');
    throw new Error('Twilio is not configured');
  }

  try {
    const result = await client.messages.create({
      body: message,
      from: phoneNumber,
      to: toNumber,
    });
    return { success: true, sid: result.sid };
  } catch (error) {
    console.error('[v0] SMS error:', error);
    throw error;
  }
}

export async function makeCall(toNumber: string, campaignId: string, inviteeId: string) {
  if (!client) {
    console.error('[v0] Twilio not configured');
    throw new Error('Twilio is not configured');
  }

  try {
    const callbackUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/twilio/webhook?campaignId=${campaignId}&inviteeId=${inviteeId}`;
    
    const call = await client.calls.create({
      url: callbackUrl,
      to: toNumber,
      from: phoneNumber,
    });
    return { success: true, callSid: call.sid };
  } catch (error) {
    console.error('[v0] Call error:', error);
    throw error;
  }
}

export async function getCallStatus(callSid: string) {
  if (!client) {
    throw new Error('Twilio is not configured');
  }

  try {
    const call = await client.calls(callSid).fetch();
    return {
      status: call.status,
      duration: call.duration,
      startTime: call.dateCreated,
    };
  } catch (error) {
    console.error('[v0] Error fetching call status:', error);
    throw error;
  }
}
