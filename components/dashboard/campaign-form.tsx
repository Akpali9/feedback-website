'use client';

import React from "react"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CampaignForm() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, question }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to create campaign');
        return;
      }

      router.push(`/dashboard/campaigns/${data.campaign.id}`);
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error('[v0] Campaign creation error:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Create New Campaign</CardTitle>
        <CardDescription>Create a feedback collection campaign</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div>}

          <div className="space-y-2">
            <label htmlFor="title" className="block font-medium">
              Campaign Title
            </label>
            <Input
              id="title"
              placeholder="e.g., Product Feedback Survey"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="question" className="block font-medium">
              Question for Invitees
            </label>
            <Textarea
              id="question"
              placeholder="What would you like to ask your invitees?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              required
              rows={5}
            />
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? 'Creating Campaign...' : 'Create Campaign'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
