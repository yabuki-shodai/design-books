"use client";

import { useRef, useId } from "react";

/**
 * 完了ダイアログ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const CompletionDialog = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <div className="relative flex min-h-40 w-full items-center justify-center py-4">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
      >
        送信完了を表示
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-2xl border-0 bg-white p-0 text-gray-900 backdrop:bg-black/40"
      >
        <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl">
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
              onClick={() => dialog.current?.close()}
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
            >
              閉じる
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export { CompletionDialog };
export { CompletionDialog as Example };
