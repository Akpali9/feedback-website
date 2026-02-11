'use client';

import { useEffect, useState, useCallback } from 'react';

interface Invitee {
  id: string;
  name: string;
  phone: string;
  response_status: 'pending' | 'responded' | 'called';
  responded_at: string | null;
}

export function useRealtimeInvitees(campaignId: string, enabled: boolean = true) {
  const [invitees, setInvitees] = useState<Invitee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatedCount, setUpdatedCount] = useState(0);

  const fetchInvitees = useCallback(async () => {
    if (!campaignId || !enabled) return;

    try {
      const response = await fetch(`/api/campaigns/${campaignId}/invitees`);
      if (!response.ok) throw new Error('Failed to fetch invitees');

      const data = await response.json();
      const newInvitees = data.invitees || [];

      setInvitees((prev) => {
        // Track status changes
        let changedCount = 0;
        const prevMap = new Map(prev.map((i) => [i.id, i]));

        newInvitees.forEach((invitee: Invitee) => {
          const prevInvitee = prevMap.get(invitee.id);
          if (prevInvitee && prevInvitee.response_status !== invitee.response_status) {
            changedCount++;
          }
        });

        if (changedCount > 0) {
          console.log('[v0] Invitee status changed:', changedCount);
          setUpdatedCount((count) => count + changedCount);
        }

        return newInvitees;
      });

      setError(null);
    } catch (err) {
      console.error('[v0] Error fetching invitees:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch invitees');
    } finally {
      setLoading(false);
    }
  }, [campaignId, enabled]);

  // Initial fetch
  useEffect(() => {
    if (enabled) {
      fetchInvitees();
    }
  }, [enabled, fetchInvitees]);

  // Set up polling interval
  useEffect(() => {
    if (!enabled) return;

    // Poll every 2 seconds
    const interval = setInterval(() => {
      fetchInvitees();
    }, 2000);

    return () => clearInterval(interval);
  }, [enabled, fetchInvitees]);

  const resetUpdatedCount = useCallback(() => {
    setUpdatedCount(0);
  }, []);

  return {
    invitees,
    loading,
    error,
    updatedCount,
    resetUpdatedCount,
    refetch: fetchInvitees,
  };
}
