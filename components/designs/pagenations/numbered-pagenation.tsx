"use client";

import { useState } from "react";

const pages = [1, 2, 3, 4, 5] as const;

export const NumberedPagenation = () => {
  const [currentPage, setCurrentPage] = useState(2);

  return (
    <nav aria-label="Numbered pagination" className="flex w-full justify-center">
      <div className="flex items-center gap-2">
        {pages.map((page) => {
          const isActive = page === currentPage;

          return (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm transition ${
                isActive
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
