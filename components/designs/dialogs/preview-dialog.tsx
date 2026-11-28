"use client";

import { useState } from "react";

export const PreviewDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex min-h-40 w-full items-center justify-center py-4">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
      >
        画像を表示
      </button>

      {isOpen ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-black/30 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl"
          >
            <div className="h-56 rounded-lg bg-gray-100" />
            <p className="mt-4 text-base font-semibold text-gray-900">予約完了画面</p>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              予約完了後に表示される案内画像のプレビューです。
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
