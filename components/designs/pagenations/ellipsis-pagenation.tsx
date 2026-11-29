"use client";

import { useState } from "react";

/**
 * 省略付きページネーション
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const totalPages = 12;

const getVisiblePages = (currentPage: number) => {
  if (currentPage <= 3) {
    return [1, 2, 3, "...", totalPages] as const;
  }
  if (currentPage >= totalPages - 2) {
    return [1, "...", totalPages - 2, totalPages - 1, totalPages] as const;
  }
  return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages] as const;
};

const EllipsisPagenation = () => {
  const [currentPage, setCurrentPage] = useState(6);
  const visiblePages = getVisiblePages(currentPage);
  return (
    <nav aria-label="Ellipsis pagination" className="flex w-full justify-center">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
          disabled={currentPage === 1}
          className={`rounded-lg px-3 py-2 text-sm transition ${
            currentPage === 1
              ? "cursor-not-allowed bg-gray-100 text-gray-400"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          ←
        </button>

        {visiblePages.map((page, index) =>
          page === "..." ? (
            <span key={`ellipsis-${index}`} className="px-2 text-sm text-gray-400">
              ...
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm transition ${
                page === currentPage
                  ? "border-green-600 bg-green-600 text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
          disabled={currentPage === totalPages}
          className={`rounded-lg px-3 py-2 text-sm transition ${
            currentPage === totalPages
              ? "cursor-not-allowed bg-gray-100 text-gray-400"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          →
        </button>
      </div>
    </nav>
  );
};

export { EllipsisPagenation };
export { EllipsisPagenation as Example };
