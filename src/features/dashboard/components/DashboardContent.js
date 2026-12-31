"use client";

import DashboardWelcome from "@/features/dashboard/components/DashboardWelcome";
import DashboardStats from "@/features/dashboard/components/DashboardStats";
import DashboardQuickActions from "@/features/dashboard/components/DashboardQuickActions";
import ContentDistributionChart from "@/features/dashboard/components/ContentDistributionChart";
import RecentProjects from "@/features/dashboard/components/RecentProjects";
import RecentEnquiries from "@/features/dashboard/components/RecentEnquiries";
import DashboardActivity from "@/features/dashboard/components/DashboardActivity";
import useDashboard from "@/features/dashboard/hooks/useDashboard";

export default function DashboardContent() {
  const { enquiries, loading, error } = useDashboard();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        <DashboardWelcome />
        <ContentDistributionChart />
      </div>

      <DashboardQuickActions />
      <DashboardStats />
      <RecentProjects />

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        <div>
          {error ? <p className="mb-3 text-sm text-red-700">{error}</p> : null}

          <RecentEnquiries enquiries={enquiries} />
          {loading && enquiries.length === 0 ? (
            <p className="mt-2 text-xs text-[#382820]/50">
              Loading enquiries...
            </p>
          ) : null}
        </div>

        <DashboardActivity />
      </div>
    </div>
  );
}
