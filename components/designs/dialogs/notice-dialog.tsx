"use client";

import { useState } from "react";

export const NoticeDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex min-h-40 w-full items-center justify-center py-4">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-black"
      >
        お知らせを表示
      </button>

      {isOpen ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-black/30 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl"
          >
            <p className="text-base font-semibold text-gray-900">メンテナンスのお知らせ</p>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              2026年4月3日 1:00〜3:00 の間、システムメンテナンスを実施します。
            </p>
            <p className="mt-3 text-sm leading-6 text-gray-500">
              作業中は一時的に予約機能をご利用いただけません。
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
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
