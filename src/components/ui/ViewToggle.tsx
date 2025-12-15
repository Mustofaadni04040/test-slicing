export default function ViewToggle({
  view,
  onChange,
}: {
  view: string;
  onChange: (view: string) => void;
}) {
  return (
    <div className="flex rounded border overflow-hidden">
      <button
        onClick={() => onChange("grid")}
        className={`p-2 transition ${
          view === "grid" ? "bg-[#FFD409] text-black" : "bg-white text-gray-500"
        }`}
      >
        <img src="assets/icons/grid.svg" className="w-5 h-5" />
      </button>

      <button
        onClick={() => onChange("list")}
        className={`p-2 transition ${
          view === "list" ? "bg-[#FFD409] text-black" : "bg-white text-gray-500"
        }`}
      >
        <img src="assets/icons/list.svg" className="w-5 h-5" />
      </button>
    </div>
  );
}
