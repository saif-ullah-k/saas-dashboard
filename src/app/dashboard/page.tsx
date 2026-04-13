import { DollarSign, Users, FolderKanban, TrendingUp } from "lucide-react";
import StatsCard from "@/components/StatsCard";
import RevenueChart from "@/components/RevenueChart";
import RecentActivity from "@/components/RecentActivity";

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here&apos;s what&apos;s happening with your business.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Total Revenue"
          value="$45,231"
          change="+20.1% from last month"
          changeType="positive"
          icon={DollarSign}
        />
        <StatsCard
          title="Active Users"
          value="2,350"
          change="+180 new this week"
          changeType="positive"
          icon={Users}
        />
        <StatsCard
          title="Active Projects"
          value="12"
          change="+3 from last month"
          changeType="positive"
          icon={FolderKanban}
        />
        <StatsCard
          title="Growth Rate"
          value="18.2%"
          change="-2.1% from last month"
          changeType="negative"
          icon={TrendingUp}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <RecentActivity />
      </div>
    </div>
  );
}
