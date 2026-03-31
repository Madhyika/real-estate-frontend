"use client";

export default function Pagination({
  total,
  limit = 6,
  offset = 0,
  onPageChange,
}) {
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;

    const newOffset = (page - 1) * limit;
    if (onPageChange) {
      onPageChange(newOffset);
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col gap-4 rounded-[24px] paper-panel px-5 py-5 md:flex-row md:items-center md:justify-between md:px-6">
      <div className="text-sm text-stone-600">
        Showing {Math.min(offset + 1, total)} to{" "}
        {Math.min(offset + limit, total)} of {total} results
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage <= 1}
          className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-45"
        >
          ← Previous
        </button>

        <div className="flex items-center gap-1">
          {getPageNumbers().map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={`h-10 min-w-10 rounded-full px-3 text-sm font-medium transition-colors ${
                page === currentPage
                  ? "bg-stone-900 text-white"
                  : "border border-stone-300 bg-white text-stone-600 hover:border-stone-400 hover:bg-stone-50"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-45"
        >
          Next →
        </button>
      </div>

      <div className="text-sm text-stone-600">
        Page {currentPage} of {totalPages}
      </div>
    </div>
  );
}
