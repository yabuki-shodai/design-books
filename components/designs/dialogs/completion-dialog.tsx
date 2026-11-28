"use client";

import { useState } from "react";

export const CompletionDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex min-h-40 w-full items-center justify-center py-4">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
      >
        送信完了を表示
      </button>

      {isOpen ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-black/30 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-50 text-lg text-green-600">
              ✓
            </div>
            <p className="mt-4 text-base font-semibold text-gray-900">送信が完了しました</p>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              内容を確認のうえ、担当者より2営業日以内にご連絡します。
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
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
