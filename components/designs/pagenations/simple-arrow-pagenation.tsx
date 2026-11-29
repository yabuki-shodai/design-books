"use client";

import { useState } from "react";

/**
 * 矢印ページネーション
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const totalPages = 6;

const SimpleArrowPagenation = () => {
  const [currentPage, setCurrentPage] = useState(3);
  return (
    <nav
      aria-label="Simple pagination"
      className="flex w-full items-center justify-between rounded-xl border border-gray-200 bg-white p-4"
    >
      <button
        type="button"
        onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
        disabled={currentPage === 1}
        className={`rounded-lg px-4 py-2 text-sm transition ${
          currentPage === 1
            ? "cursor-not-allowed bg-gray-100 text-gray-400"
            : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
        }`}
      >
        前へ
      </button>

      <p className="text-sm text-gray-600">
        {currentPage} / {totalPages}
      </p>

      <button
        type="button"
        onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
        disabled={currentPage === totalPages}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
          currentPage === totalPages
            ? "cursor-not-allowed bg-gray-100 text-gray-400"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        次へ
      </button>
    </nav>
  );
};

export { SimpleArrowPagenation };
export { SimpleArrowPagenation as Example };
