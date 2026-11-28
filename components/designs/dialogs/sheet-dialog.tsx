"use client";

import { useState } from "react";

export const SheetDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex min-h-40 w-full items-center justify-center py-4">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
      >
        シートを開く
      </button>

      {isOpen ? (
        <div className="absolute inset-0 z-20 overflow-hidden rounded-2xl bg-black/30">
          <div className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white p-5 shadow-xl">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-gray-200" />
            <p className="text-base font-semibold text-gray-900">予約内容を確認</p>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              予約日時や人数を確認して、そのまま確定できます。
            </p>

            <div className="mt-5 space-y-2 text-sm text-gray-600">
              <p>日付: 2026/04/02</p>
              <p>時間: 14:00</p>
              <p>人数: 2名</p>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
              >
                閉じる
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
              >
                確定する
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
