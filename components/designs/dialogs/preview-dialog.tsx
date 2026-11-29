"use client";

import { useRef, useId } from "react";

/**
 * プレビューダイアログ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const PreviewDialog = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <div className="relative flex min-h-40 w-full items-center justify-center py-4">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
      >
        画像を表示
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-2xl border-0 bg-white p-0 text-gray-900 backdrop:bg-black/40"
      >
        <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl">
          <div className="h-56 rounded-lg bg-gray-100" />
          <p className="mt-4 text-base font-semibold text-gray-900">予約完了画面</p>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            予約完了後に表示される案内画像のプレビューです。
          </p>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              閉じる
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export { PreviewDialog };
export { PreviewDialog as Example };
