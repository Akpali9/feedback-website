import Sidebar from '@/components/dashboard/sidebar';
import CampaignForm from '@/components/dashboard/campaign-form';

export default function NewCampaignPage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Create Campaign</h1>
            <p className="text-gray-600 mt-2">Start a new feedback collection campaign</p>
          </div>
          <CampaignForm />
        </div>
      </div>
    </div>
  );
}
