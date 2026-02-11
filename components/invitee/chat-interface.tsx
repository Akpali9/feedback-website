'use client';

import React from "react"

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Send } from 'lucide-react';

interface Message {
  id: string;
  type: 'question' | 'response';
  text: string;
  timestamp: Date;
}

interface Props {
  campaignTitle: string;
  question: string;
  inviteeId: string;
  campaignId: string;
}

export default function ChatInterface({
  campaignTitle,
  question,
  inviteeId,
  campaignId,
}: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Add initial question message
    setMessages([
      {
        id: '1',
        type: 'question',
        text: question,
        timestamp: new Date(),
      },
    ]);
  }, [question]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || submitted) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'response',
      text: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Submit feedback
      const response = await fetch(`/api/campaigns/${campaignId}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inviteeId,
          feedbackText: input,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        // Add confirmation message
        const confirmMessage: Message = {
          id: Date.now().toString() + '-confirm',
          type: 'question',
          text: 'Thank you for your feedback! Your response has been recorded.',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, confirmMessage]);
      }
    } catch (error) {
      console.error('[v0] Error submitting feedback:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-screen flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-gray-900">{campaignTitle}</h1>
        <p className="text-sm text-gray-600">Feedback Collection</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="space-y-4 max-w-2xl mx-auto">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.type === 'response' ? 'justify-end' : 'justify-start'
              }`}
            >
              <Card
                className={`max-w-lg ${
                  message.type === 'response'
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white'
                }`}
              >
                <CardContent className="pt-4">
                  <p>{message.text}</p>
                  <p
                    className={`mt-2 text-xs ${
                      message.type === 'response'
                        ? 'text-blue-100'
                        : 'text-gray-500'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      {!submitted && (
        <div className="border-t border-gray-200 bg-white p-6">
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-2xl mx-auto">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your feedback here... (use keyboard)"
              disabled={loading || submitted}
              className="flex-1"
              autoFocus
            />
            <Button
              type="submit"
              disabled={loading || !input.trim()}
              size="icon"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
          <p className="mt-3 text-xs text-gray-500 text-center">
            Use your keyboard to type your response above
          </p>
        </div>
      )}
    </div>
  );
}
