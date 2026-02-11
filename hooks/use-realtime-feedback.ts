'use client';

import { useEffect, useState, useCallback, useRef } from 'react';

interface Feedback {
  id: string;
  name: string;
  feedback_text: string;
  created_at: string;
}

export function useRealtimeFeedback(campaignId: string, enabled: boolean = true) {
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newCount, setNewCount] = useState(0);
  const lastFeedbackIdRef = useRef<string | null>(null);
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchFeedback = useCallback(async () => {
    if (!campaignId || !enabled) return;

    try {
      const response = await fetch(`/api/campaigns/${campaignId}/feedback`);
      if (!response.ok) throw new Error('Failed to fetch feedback');

      const data = await response.json();
      const newFeedback = data.feedback || [];

      setFeedback((prev) => {
        // Check for new feedback items
        const prevIds = new Set(prev.map((f) => f.id));
        const newItems = newFeedback.filter((f: Feedback) => !prevIds.has(f.id));

        if (newItems.length > 0) {
          console.log('[v0] New feedback detected:', newItems.length);
          setNewCount((count) => count + newItems.length);
        }

        return newFeedback;
      });

      setError(null);
    } catch (err) {
      console.error('[v0] Error fetching feedback:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch feedback');
    } finally {
      setLoading(false);
    }
  }, [campaignId, enabled]);

  // Initial fetch
  useEffect(() => {
    if (enabled) {
      fetchFeedback();
    }
  }, [enabled, fetchFeedback]);

  // Set up polling interval
  useEffect(() => {
    if (!enabled) return;

    // Poll every 2 seconds for real-time feel
    pollingIntervalRef.current = setInterval(() => {
      fetchFeedback();
    }, 2000);

    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, [enabled, fetchFeedback]);

  const resetNewCount = useCallback(() => {
    setNewCount(0);
  }, []);

  return {
    feedback,
    loading,
    error,
    newCount,
    resetNewCount,
    refetch: fetchFeedback,
  };
}
