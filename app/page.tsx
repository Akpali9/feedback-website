import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Phone, MessageSquare, BarChart3 } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900">FeedbackHub</h1>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-24 text-center">
        <h2 className="text-5xl font-bold tracking-tight text-gray-900">
          Collect Feedback Your Way
        </h2>
        <p className="mt-6 text-xl text-gray-600">
          Reach out to invitees via voice calls, SMS, or messaging. Get real-time feedback on
          anything you want to know.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link href="/signup">
            <Button size="lg">Start Free Now</Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" size="lg">
              Already have an account?
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Feature 1 */}
          <div className="rounded-lg bg-white p-8 shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <Phone className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-gray-900">Voice Calls</h3>
            <p className="mt-2 text-gray-600">
              Make real voice calls to your invitees using Twilio integration for direct feedback.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="rounded-lg bg-white p-8 shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <MessageSquare className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-gray-900">SMS & Messaging</h3>
            <p className="mt-2 text-gray-600">
              Send SMS messages and collect responses through a simple, keyboard-friendly chat interface.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="rounded-lg bg-white p-8 shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <BarChart3 className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-gray-900">Dashboard</h3>
            <p className="mt-2 text-gray-600">
              Track all feedback in one place with a comprehensive creator dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <h2 className="text-center text-3xl font-bold text-gray-900 mb-12">How It Works</h2>
        <div className="space-y-8">
          <div className="flex gap-6 items-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold flex-shrink-0">
              1
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Create a Campaign</h3>
              <p className="mt-2 text-gray-600">
                Set up a new feedback campaign with your question or topic.
              </p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold flex-shrink-0">
              2
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Add Invitees</h3>
              <p className="mt-2 text-gray-600">
                Add phone numbers of people you want to get feedback from.
              </p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold flex-shrink-0">
              3
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Send Call or SMS</h3>
              <p className="mt-2 text-gray-600">
                Reach out via voice call or SMS with your question.
              </p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold flex-shrink-0">
              4
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Collect & Track</h3>
              <p className="mt-2 text-gray-600">
                View all responses in your dashboard as they come in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-6xl px-4 py-24 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Ready to start collecting feedback?</h2>
        <p className="mt-4 text-gray-600">Join creators who are getting real insights from their audience.</p>
        <Link href="/signup">
          <Button size="lg" className="mt-6">
            Get Started Free
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 py-8">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-gray-600">
          <p>&copy; 2024 FeedbackHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
