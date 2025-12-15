import FilterChip from "../ui/FilterChips";
import FilterPanel from "../ui/FilterPanel";

const filters = [
  {
    label: "03 Jul 24, 04:45 - 02 Jul 24, 04:50",
    icon: "/assets/icons/clock-fill.svg",
  },
  {
    label: "03 Jul 24, 04:45 - 02 Jul 24, 04:50",
    icon: "/assets/icons/clock-fill.svg",
  },
  {
    label: "03 Jul 24, 04:45 - 02 Jul 24, 04:50",
    icon: "/assets/icons/clock-fill.svg",
  },
  {
    label: "Pilkada 2024 - Polri",
    icon: "/assets/icons/chat-fill.svg",
  },
  {
    label: "Online News, Printed News",
    icon: "/assets/icons/stack-fill.svg",
  },
  {
    label: "CNN Indonesia",
    icon: "/assets/icons/number-fill.svg",
  },
  {
    label: "With Attachment",
    icon: "/assets/icons/abjad-fill.svg",
  },
];

export default function DashboardFilter() {
  return (
    <section className="flex items-center gap-2">
      <FilterPanel />
      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        {filters.map((filter, index) => (
          <FilterChip
            key={filter.label + index}
            label={filter.label}
            icon={filter.icon}
            onRemove={() => {}}
          />
        ))}
      </div>
    </section>
  );
}
