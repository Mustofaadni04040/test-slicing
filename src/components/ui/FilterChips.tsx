import type { ReactNode } from "react";

interface FilterChipProps {
  icon?: ReactNode;
  label: string;
  onRemove?: () => void;
}

const FilterChip = ({ icon, label }: FilterChipProps) => {
  return (
    <div className="flex max-w-xs items-center gap-2 rounded-md border border-slate-700 bg-[#E7EFF8] px-3 py-1.5 text-sm text-gray-700 shadow-sm">
      {icon && <img src={icon as string} alt="icon" className="h-4 w-4" />}

      <span className="min-w-0 truncate font-medium">{label}</span>
    </div>
  );
};

export default FilterChip;
