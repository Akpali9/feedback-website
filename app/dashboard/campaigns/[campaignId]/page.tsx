'use client';

import { useState } from 'react';
import Sidebar from '@/components/dashboard/sidebar';
import AddInvitee from '@/components/dashboard/add-invitee';
import InviteesList from '@/components/dashboard/invitees-list';
import FeedbackList from '@/components/dashboard/feedback-list';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Props {
  params: { campaignId: string };
}

export default function CampaignDetailPage({ params }: Props) {
  const [refreshInvitees, setRefreshInvitees] = useState(false);
  const [refreshFeedback, setRefreshFeedback] = useState(false);

  function handleInviteeAdded() {
    setRefreshInvitees(!refreshInvitees);
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Campaign Details</h1>
            <p className="text-gray-600 mt-2">Manage invitees and track feedback</p>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Add Invitees */}
            <div className="lg:col-span-1">
              <AddInvitee campaignId={params.campaignId} onSuccess={handleInviteeAdded} />
            </div>

            {/* Right Column - Invitees and Feedback */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-semibold mb-4">Invitees</h2>
                <InviteesList campaignId={params.campaignId} refresh={refreshInvitees} />
              </div>

              <div>
                <h2 className="text-2xl font-semibold mb-4">Responses</h2>
                <FeedbackList campaignId={params.campaignId} refresh={refreshFeedback} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
