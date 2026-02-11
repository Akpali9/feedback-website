import Sidebar from '@/components/dashboard/sidebar';
import CampaignsList from '@/components/dashboard/campaigns-list';

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Your Campaigns</h1>
            <p className="text-gray-600 mt-2">Manage and track your feedback campaigns</p>
          </div>
          <CampaignsList />
        </div>
      </div>
    </div>
  );
}
