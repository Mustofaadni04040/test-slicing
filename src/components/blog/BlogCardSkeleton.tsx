export default function BlogCardSkeleton({ view }: { view: string }) {
  return (
    <div
      className={`transition-all duration-300 ease-in-out
        ${view === "list" ? "flex gap-4" : ""}`}
    >
      <div
        className={`bg-gray-200 animate-pulse rounded
          ${view === "list" ? "w-64 h-40" : "w-full h-48"}`}
      />

      <div className="flex flex-col gap-2 w-full">
        <div
          className={`flex items-center gap-2 ${
            view === "grid" && "pt-4"
          } px-2`}
        >
          <div className="w-5 h-5 rounded-full bg-gray-200 animate-pulse" />
          <div className="h-3 w-20 bg-gray-200 animate-pulse rounded" />
        </div>

        <div className="px-2">
          <div className="h-4 w-3/4 bg-gray-200 animate-pulse rounded" />
        </div>

        <div className="px-2 space-y-2">
          <div className="h-3 w-full bg-gray-200 animate-pulse rounded" />
          <div className="h-3 w-5/6 bg-gray-200 animate-pulse rounded" />
        </div>

        {/* footer */}
        <div className="px-2 flex flex-wrap gap-4 mt-2">
          <div className="h-3 w-24 bg-gray-200 animate-pulse rounded" />

          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-4 w-10 bg-gray-200 animate-pulse rounded"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
