"use client";

import { useRef, useId } from "react";

/**
 * お知らせダイアログ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const NoticeDialog = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <div className="relative flex min-h-40 w-full items-center justify-center py-4">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-black"
      >
        お知らせを表示
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-2xl border-0 bg-white p-0 text-gray-900 backdrop:bg-black/40"
      >
        <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl">
          <p id={titleId} className="text-base font-semibold text-gray-900">
            メンテナンスのお知らせ
          </p>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            2026年4月3日 1:00〜3:00 の間、システムメンテナンスを実施します。
          </p>
          <p className="mt-3 text-sm leading-6 text-gray-500">
            作業中は一時的に予約機能をご利用いただけません。
          </p>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
            >
              閉じる
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export { NoticeDialog };
export { NoticeDialog as Example };
