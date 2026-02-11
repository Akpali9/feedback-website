'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useRealtimeInvitees } from '@/hooks/use-realtime-invitees';

interface Props {
  campaignId: string;
  refresh: boolean;
}

export default function InviteesList({ campaignId, refresh }: Props) {
  const { invitees, loading, updatedCount, resetUpdatedCount } = useRealtimeInvitees(campaignId, true);
  const [selectedInvitee, setSelectedInvitee] = useState<string | null>(null);
  const [callType, setCallType] = useState<'sms' | 'voice'>('sms');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    resetUpdatedCount();
  }, [refresh, resetUpdatedCount]);

  async function handleSendCall(inviteeId: string, phoneNumber: string) {
    setSending(true);
    try {
      const response = await fetch('/api/calls', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inviteeId,
          campaignId,
          phoneNumber,
          callType,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        console.error('[v0] Error sending call:', data.error);
      } else {
        alert(`${callType === 'sms' ? 'SMS' : 'Call'} sent successfully!`);
      }
    } catch (error) {
      console.error('[v0] Error:', error);
    } finally {
      setSending(false);
    }
  }

  if (loading && invitees.length === 0) {
    return <div className="text-center text-gray-500">Loading invitees...</div>;
  }

  if (invitees.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <Phone className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="font-semibold text-gray-900">No invitees yet</h3>
          <p className="text-sm text-gray-600 mt-2">Add invitees to start collecting feedback</p>
        </CardContent>
      </Card>
    );
  }

  const responded = invitees.filter((i) => i.response_status === 'responded').length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Total: {invitees.length}</h3>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
            <CheckCircle2 className="h-3 w-3" />
            {responded} responded
          </div>
          {updatedCount > 0 && (
            <div className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full animate-pulse">
              +{updatedCount} updated
            </div>
          )}
        </div>
      </div>

      {invitees.map((invitee) => (
        <Card
          key={invitee.id}
          className={`transition-all duration-300 ${
            invitee.response_status === 'responded' ? 'bg-green-50 border-green-200' : ''
          }`}
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-lg">{invitee.name}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  {invitee.phone}
                  {invitee.response_status === 'responded' && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">
                      Responded
                    </span>
                  )}
                  {invitee.response_status === 'called' && (
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-semibold">
                      Called
                    </span>
                  )}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedInvitee(invitee.id);
                    setCallType('sms');
                    handleSendCall(invitee.id, invitee.phone);
                  }}
                  disabled={sending || invitee.response_status === 'responded'}
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  SMS
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedInvitee(invitee.id);
                    setCallType('voice');
                    handleSendCall(invitee.id, invitee.phone);
                  }}
                  disabled={sending || invitee.response_status === 'responded'}
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Call
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
