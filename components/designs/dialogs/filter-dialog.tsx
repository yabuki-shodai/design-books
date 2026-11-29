"use client";

import { useRef, useId, useState } from "react";

/**
 * 絞り込みダイアログ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const FilterDialog = ({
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
        絞り込み
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-2xl border-0 bg-white p-0 text-gray-900 backdrop:bg-black/40"
      >
        <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
          <p id={titleId} className="text-base font-semibold text-gray-900">
            絞り込み条件
          </p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void confirm();
            }}
            className="mt-4 space-y-4"
          >
            <label className="flex flex-col gap-2 text-sm text-gray-700">
              公開状態
              <select
                name="status"
                className="h-11 rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none"
              >
                <option>すべて</option>
                <option>公開中</option>
                <option>下書き</option>
              </select>
            </label>

            <label className="flex flex-col gap-2 text-sm text-gray-700">
              期間
              <select
                name="period"
                className="h-11 rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none"
              >
                <option>過去30日</option>
                <option>過去90日</option>
                <option>今年</option>
              </select>
            </label>
          </form>

          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => dialog.current?.querySelector("form")?.reset()}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
            >
              リセット
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => void confirm()}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              適用する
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

export { FilterDialog };
export { FilterDialog as Example };
