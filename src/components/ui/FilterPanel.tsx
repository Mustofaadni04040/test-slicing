import { useState } from "react";
import FilterModal from "./FilterModal";
import Button from "./Button";

const FilterPanel = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex flex-col gap-1 items-start">
      <Button
        onClick={() => setOpen(true)}
        classname="min-w-28 py-2 px-3 text-sm font-semibold rounded-md flex items-center justify-center gap-2 border border-slate-200 shadow-xs"
      >
        Filter
        <div className="flex items-center gap-1">
          <span className="flex items-center justify-center bg-[#E7EFF8] rounded-full w-5 h-5 text-xs">
            5
          </span>
          <img
            src="/assets/icons/arrow-bottom.svg"
            alt="arrow icon"
            className="w-3 h-3"
          />
        </div>
      </Button>

      <FilterModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
};

export default FilterPanel;
