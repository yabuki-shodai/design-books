"use client";

import { useState } from "react";

export const FilterDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex min-h-40 w-full items-center justify-center py-4">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
      >
        絞り込み
      </button>

      {isOpen ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-black/30 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl"
          >
            <p className="text-base font-semibold text-gray-900">絞り込み条件</p>

            <div className="mt-4 space-y-4">
              <label className="flex flex-col gap-2 text-sm text-gray-700">
                公開状態
                <select className="h-11 rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none">
                  <option>すべて</option>
                  <option>公開中</option>
                  <option>下書き</option>
                </select>
              </label>

              <label className="flex flex-col gap-2 text-sm text-gray-700">
                期間
                <select className="h-11 rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none">
                  <option>過去30日</option>
                  <option>過去90日</option>
                  <option>今年</option>
                </select>
              </label>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
              >
                リセット
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                適用する
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
