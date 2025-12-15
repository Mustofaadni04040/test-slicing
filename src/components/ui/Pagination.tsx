import Button from "./Button";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  const getPages = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      if (currentPage > 3) {
        pages.push("...");
      }

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("...");
      }

      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2">
      <Button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        classname="p-2 rounded hover:bg-gray-100 disabled:opacity-40"
      >
        <img src="/assets/icons/arrow-left.svg" className="w-3 h-3" />
      </Button>

      {getPages().map((page, index) =>
        page === "..." ? (
          <span key={index} className="px-2 text-gray-400 select-none">
            ...
          </span>
        ) : (
          <Button
            key={`page-${page}-${index}`}
            onClick={() => onPageChange(page as number)}
            classname={`w-9 h-9 rounded-sm text-sm font-medium transition
              ${
                page === currentPage
                  ? "bg-[#3A70D9] text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }
            `}
          >
            {page}
          </Button>
        )
      )}

      <Button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        classname="p-2 rounded hover:bg-gray-100 disabled:opacity-40"
      >
        <img src="/assets/icons/arrow-right.svg" className="w-3 h-3" />
      </Button>
    </div>
  );
}
