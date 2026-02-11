'use client';

import { useEffect, useState } from 'react';
import ChatInterface from '@/components/invitee/chat-interface';
import { useParams } from 'next/navigation';

interface InviteeSession {
  id: string;
  campaign_id: string;
  question: string;
  title: string;
}

export default function RespondPage() {
  const params = useParams();
  const inviteeId = params.inviteeId as string;
  const [session, setSession] = useState<InviteeSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSession();
  }, [inviteeId]);

  async function fetchSession() {
    try {
      const response = await fetch(`/api/invitees/${inviteeId}`);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to load session');
        return;
      }

      setSession(data.session);
    } catch (err) {
      setError('An error occurred');
      console.error('[v0] Error fetching session:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="flex h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-md rounded-lg bg-white p-8 text-center shadow-lg">
          <h1 className="text-2xl font-bold text-gray-900">Error</h1>
          <p className="mt-4 text-gray-600">{error || 'Invalid session'}</p>
        </div>
      </div>
    );
  }

  return (
    <ChatInterface
      campaignTitle={session.title}
      question={session.question}
      inviteeId={inviteeId}
      campaignId={session.campaign_id}
    />
  );
}
