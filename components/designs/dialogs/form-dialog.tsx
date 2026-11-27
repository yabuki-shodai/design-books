"use client";

import { useState } from "react";

export const FormDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex min-h-40 w-full items-center justify-center py-4">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
      >
        メモを追加
      </button>

      {isOpen ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-black/30 p-4">
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl"
          >
            <p className="text-base font-semibold text-gray-900">メモを追加</p>

            <div className="mt-4 space-y-4">
              <label className="flex flex-col gap-2 text-sm text-gray-700">
                件名
                <input
                  type="text"
                  placeholder="例: 来店前に確認"
                  className="h-11 rounded-lg border border-gray-300 px-3 text-sm text-gray-900 outline-none"
                />
              </label>

              <label className="flex flex-col gap-2 text-sm text-gray-700">
                内容
                <textarea
                  rows={4}
                  placeholder="メモ内容を入力"
                  className="resize-none rounded-lg border border-gray-300 px-3 py-3 text-sm text-gray-900 outline-none"
                />
              </label>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
              >
                キャンセル
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                保存する
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
