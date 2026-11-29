"use client";

import { useRef, useId, useState } from "react";

/**
 * シートダイアログ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const SheetDialog = ({
  onConfirm,
}: {
  onConfirm?: (values: Record<string, FormDataEntryValue>) => void | Promise<void>;
} = {}) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState("");
  async function confirm() {
    const form = dialog.current?.querySelector("form");
    if (pending || (form && !form.reportValidity())) return;
    setPending(true);
    setFailure("");
    try {
      await onConfirm?.(form ? Object.fromEntries(new FormData(form)) : {});
      dialog.current?.close();
    } catch {
      setFailure("処理に失敗しました。もう一度お試しください。");
    } finally {
      setPending(false);
    }
  }
  return (
    <div className="relative flex min-h-40 w-full items-center justify-center py-4">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
      >
        シートを開く
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-2xl border-0 bg-white p-0 text-gray-900 backdrop:bg-black/40"
      >
        <div className="w-full rounded-t-2xl bg-white p-5 shadow-xl">
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-gray-200" />
          <p id={titleId} className="text-base font-semibold text-gray-900">
            予約内容を確認
          </p>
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
              onClick={() => dialog.current?.close()}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
            >
              閉じる
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => void confirm()}
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
            >
              確定する
            </button>
          </div>
        </div>
        <p role="alert" className="px-5 pb-3 text-sm text-red-700">
          {failure}
        </p>
      </dialog>
    </div>
  );
};

export { SheetDialog };
export { SheetDialog as Example };
