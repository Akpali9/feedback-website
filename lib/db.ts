import { Pool } from '@neondatabase/serverless';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function query(text: string, params?: unknown[]) {
  try {
    const result = await pool.query(text, params);
    return result;
  } catch (error) {
    console.error('[v0] Database error:', error);
    throw error;
  }
}

export async function getUser(userId: string) {
  const result = await query('SELECT * FROM users WHERE id = $1', [userId]);
  return result.rows[0];
}

export async function getUserByEmail(email: string) {
  const result = await query('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0];
}

export async function createUser(email: string, passwordHash: string) {
  const result = await query(
    'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email',
    [email, passwordHash]
  );
  return result.rows[0];
}

export async function getCampaigns(userId: string) {
  const result = await query(
    'SELECT * FROM campaigns WHERE creator_id = $1 ORDER BY created_at DESC',
    [userId]
  );
  return result.rows;
}

export async function createCampaign(userId: string, title: string, question: string) {
  const result = await query(
    'INSERT INTO campaigns (creator_id, title, question) VALUES ($1, $2, $3) RETURNING *',
    [userId, title, question]
  );
  return result.rows[0];
}

export async function getInvitees(campaignId: string) {
  const result = await query(
    'SELECT * FROM invitees WHERE campaign_id = $1 ORDER BY created_at DESC',
    [campaignId]
  );
  return result.rows;
}

export async function createInvitee(campaignId: string, phoneNumber: string, name: string) {
  const result = await query(
    'INSERT INTO invitees (campaign_id, phone_number, name) VALUES ($1, $2, $3) RETURNING *',
    [campaignId, phoneNumber, name]
  );
  return result.rows[0];
}

export async function getFeedback(campaignId: string) {
  const result = await query(
    'SELECT f.*, i.name FROM feedback f JOIN invitees i ON f.invitee_id = i.id WHERE f.campaign_id = $1 ORDER BY f.created_at DESC',
    [campaignId]
  );
  return result.rows;
}

export async function submitFeedback(inviteeId: string, campaignId: string, feedbackText: string) {
  const result = await query(
    'INSERT INTO feedback (invitee_id, campaign_id, feedback_text) VALUES ($1, $2, $3) RETURNING *',
    [inviteeId, campaignId, feedbackText]
  );
  return result.rows[0];
}

export async function getInviteeSession(inviteeId: string) {
  const result = await query(
    'SELECT i.*, c.question, c.title FROM invitees i JOIN campaigns c ON i.campaign_id = c.id WHERE i.id = $1',
    [inviteeId]
  );
  return result.rows[0];
}

export async function createCallLog(inviteeId: string, campaignId: string, callType: string) {
  const result = await query(
    'INSERT INTO call_logs (invitee_id, campaign_id, call_type, status) VALUES ($1, $2, $3, $4) RETURNING *',
    [inviteeId, campaignId, callType, 'initiated']
  );
  return result.rows[0];
}
