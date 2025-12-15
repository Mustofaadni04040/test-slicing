import DashboardDetailStatsCard from "../components/dashboard/DashboardDetailStatsCard";
import DashboardFilter from "../components/dashboard/DashboardFilter";
import DashboardStatsCard from "../components/dashboard/DashboardStatsCard";
import DashboardStatsChart from "../components/dashboard/DashboardStatsChart";
import DashboardTopRequestChart from "../components/dashboard/DashboardTopRequestChart";
import { topRequestData } from "../utils/statsData";

export default function DashboardPage() {
  return (
    <div className="px-8 my-3 w-full">
      <DashboardFilter />
      <DashboardStatsCard />
      <DashboardStatsChart />
      <div className="my-6 grid grid-cols-2 gap-6">
        <DashboardDetailStatsCard />
        <DashboardTopRequestChart data={topRequestData} />;
      </div>
    </div>
  );
}
