import DashboardWelcome from "@/features/dashboard/components/DashboardWelcome";
import DashboardStats from "@/features/dashboard/components/DashboardStats";
import DashboardQuickActions from "@/features/dashboard/components/DashboardQuickActions";
import ContentDistributionChart from "@/features/dashboard/components/ContentDistributionChart";
import RecentProjects from "@/features/dashboard/components/RecentProjects";
import RecentEnquiries from "@/features/dashboard/components/RecentEnquiries";
import DashboardActivity from "@/features/dashboard/components/DashboardActivity";
import RecentEnquiriesSection from "@/features/dashboard/components/RecentEnquiriesSection";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* ROW 1: WELCOME + DISTRIBUTION */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        <DashboardWelcome />
        <ContentDistributionChart />
      </div>

      {/* ROW 2: QUICK ACTIONS */}
      <DashboardQuickActions />

      {/* ROW 3: STATISTICS */}
      <DashboardStats />

      {/* ROW 4: RECENT PROJECTS */}
      <RecentProjects />

      {/* ROW 5: ENQUIRIES + ACTIVITY */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        <RecentEnquiriesSection />
        <DashboardActivity />
      </div>
    </div>
  );
}
