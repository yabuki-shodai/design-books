"use client";

import { useState } from "react";

/**
 * 件数表示付きページネーション
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const itemsPerPage = 20;

const totalItems = 96;

const totalPages = 5;

const SummaryPagenation = () => {
  const [currentPage, setCurrentPage] = useState(2);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);
  return (
    <div className="flex w-full flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 md:flex-row md:items-center md:justify-between">
      <p className="text-sm text-gray-600">
        {startItem}〜{endItem}件を表示 / 全{totalItems}件
      </p>

      <nav aria-label="Summary pagination" className="flex items-center gap-2">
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

        <span className="text-sm text-gray-600">
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
          disabled={currentPage === totalPages}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
            currentPage === totalPages
              ? "cursor-not-allowed bg-gray-100 text-gray-400"
              : "bg-green-600 text-white hover:bg-green-700"
          }`}
        >
          次へ
        </button>
      </nav>
    </div>
  );
};

export { SummaryPagenation };
export { SummaryPagenation as Example };
