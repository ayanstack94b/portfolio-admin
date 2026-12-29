import DashboardStats from "@/features/dashboard/components/DashboardStats";
import DashboardWelcome from "@/features/dashboard/components/DashboardWelcome";

export default function DashboardPage() {
  return (
    <div>
      <DashboardWelcome />
      <DashboardStats />
    </div>
  );
}
