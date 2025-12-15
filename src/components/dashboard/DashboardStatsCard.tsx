import { statsDataCard } from "../../utils/statsData";
import StatCard from "../ui/StatCard";

export default function DashboardStatsCard() {
  return (
    <section className="my-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {statsDataCard.map((item) => (
        <StatCard
          key={item.id}
          variant="summary"
          title={item.title}
          value={item.value}
          subtitle={item.subtitle}
          icon={item.icon}
        />
      ))}
    </section>
  );
}
