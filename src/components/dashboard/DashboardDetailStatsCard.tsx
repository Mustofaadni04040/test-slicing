import { statsDataCardDetail } from "../../utils/statsData";
import StatCard from "../ui/StatCard";

export default function DashboardDetailStatsCard() {
  return (
    <section className="col-span-1 grid grid-cols-1 gap-6 sm:grid-cols-2">
      {statsDataCardDetail.map((item, index) => (
        <StatCard
          key={item.id}
          index={index}
          title={item.title}
          value={item.value}
          subtitle={item.subtitle}
          variant="detail"
        />
      ))}
    </section>
  );
}
