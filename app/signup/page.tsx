import SignupForm from '@/components/auth/signup-form';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900">FeedbackHub</h1>
          <p className="mt-2 text-gray-600">Create your account to start collecting feedback</p>
        </div>
        <SignupForm />
      </div>
    </div>
  );
}
