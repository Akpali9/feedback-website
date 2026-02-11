import LoginForm from '@/components/auth/login-form';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900">FeedbackHub</h1>
          <p className="mt-2 text-gray-600">Collect real-time feedback from your audience</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
