"use client";

import { useState } from "react";

export const DangerDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex min-h-40 w-full items-center justify-center py-4">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
      >
        アカウントを削除
      </button>

      {isOpen ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-black/30 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl"
          >
            <p className="text-base font-semibold text-gray-900">アカウントを削除しますか？</p>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              登録情報、予約履歴、保存したデータはすべて削除され、元に戻せません。
            </p>

            <div className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              この操作は取り消せません。
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
              >
                戻る
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
              >
                削除する
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
