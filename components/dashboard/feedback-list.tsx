'use client';

import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, Zap } from 'lucide-react';
import { useRealtimeFeedback } from '@/hooks/use-realtime-feedback';

interface Props {
  campaignId: string;
  refresh: boolean;
}

export default function FeedbackList({ campaignId, refresh }: Props) {
  const { feedback, loading, newCount, resetNewCount } = useRealtimeFeedback(campaignId, true);

  useEffect(() => {
    resetNewCount();
  }, [refresh, resetNewCount]);

  if (loading && feedback.length === 0) {
    return <div className="text-center text-gray-500">Loading feedback...</div>;
  }

  if (feedback.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <MessageCircle className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="font-semibold text-gray-900">No feedback yet</h3>
          <p className="text-sm text-gray-600 mt-2 flex items-center justify-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            Responses appear instantly
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Feedback ({feedback.length})</h3>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
            <Zap className="h-3 w-3" />
            Real-time
          </div>
          {newCount > 0 && (
            <div className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full animate-pulse">
              +{newCount} new
            </div>
          )}
        </div>
      </div>
      {feedback.map((item, index) => (
        <Card
          key={item.id}
          className={`transition-all duration-500 ${
            index === 0 && newCount > 0 ? 'ring-2 ring-blue-500 ring-opacity-50 shadow-lg' : ''
          }`}
        >
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-base">{item.name}</CardTitle>
                <CardDescription className="text-xs">
                  {new Date(item.created_at).toLocaleDateString()} {new Date(item.created_at).toLocaleTimeString()}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">{item.feedback_text}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
