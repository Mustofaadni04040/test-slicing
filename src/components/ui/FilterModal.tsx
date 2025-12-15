import { useEffect, useState } from "react";
import Button from "./Button";
import Select from "./Select";

interface Props {
  open: boolean;
  onClose: () => void;
}

const FilterModal = ({ open, onClose }: Props) => {
  const [sortByAsc, setSortByAsc] = useState(true);
  const [sortByOptions, setSortByOptions] = useState("T");
  console.log(sortByOptions);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!open) return null;

  return (
    <>
      <div
        className="fixed top-0 left-0 w-screen h-screen bg-transparent"
        onClick={() => onClose()}
      />
      <div className="absolute top-10 z-10">
        <form className="w-90 rounded-md border bg-white p-3 shadow">
          {/* Sort By (Tabs) */}
          <div className="mb-4">
            <p className="mb-2 text-sm font-medium text-gray-700">Sort By</p>
            <div className="flex overflow-hidden rounded-lg border">
              {["T", "W", "M", "Q", "Y", "ADV"].map((item) => (
                <div
                  onClick={() => setSortByOptions(item)}
                  key={item}
                  className={`w-full flex items-center justify-center cursor-pointer border-r py-2 text-sm last:border-r-0 ${
                    item === sortByOptions
                      ? "bg-[#E7EFF8] hover:bg-[#E7EFF8] text-primary font-medium"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Advance Date
            </label>
            <div className="rounded-lg border px-3 py-2">
              <input
                type="date"
                placeholder="Select date"
                className="w-full text-sm outline-none"
              />
            </div>
          </div>

          <div className="mb-4">
            <Select label="Topic" options={["Topic 1", "Topic 2", "Topic 3"]} />
          </div>

          <div className="mb-4">
            <div className="flex gap-2">
              <Select
                label="Sort By"
                options={["Sort by Name", "Sort by Title"]}
                defaultValue="Sort by Name"
              />
              <div className="flex flex-col justify-end">
                <div className="mb-2 text-sm hidden">Sort</div>

                <div
                  className="min-w-24 cursor-pointer flex items-center justify-center gap-3 rounded-lg border px-4 py-2 text-sm"
                  onClick={() => setSortByAsc(!sortByAsc)}
                >
                  {sortByAsc ? "ASC" : "DESC"}
                  <img
                    src="/assets/icons/sort.svg"
                    alt="sort icon"
                    className="w-3 h-3"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <Select
              label="Media Source"
              options={["Media Source 1", "Media Source 2", "Media Source 3"]}
            />
          </div>

          <div className="flex justify-end">
            <Button
              classname="rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white hover:bg-primary/90"
              onClick={() => {
                onClose();
              }}
            >
              Apply Filter
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default FilterModal;
