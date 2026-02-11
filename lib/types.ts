export interface User {
  id: string;
  email: string;
  password_hash: string;
  created_at: string;
}

export interface Campaign {
  id: string;
  creator_id: string;
  title: string;
  question: string;
  created_at: string;
}

export interface Invitee {
  id: string;
  campaign_id: string;
  name: string;
  phone_number: string;
  created_at: string;
}

export interface Feedback {
  id: string;
  invitee_id: string;
  campaign_id: string;
  feedback_text: string;
  created_at: string;
}

export interface CallLog {
  id: string;
  invitee_id: string;
  campaign_id: string;
  call_type: string;
  status: string;
  created_at: string;
}
