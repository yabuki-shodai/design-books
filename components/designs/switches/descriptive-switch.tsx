"use client";

import { useState } from "react";

/**
 * 説明付きスイッチ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const DescriptiveSwitch = () => {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-900">自動バックアップ</p>
          <p className="text-sm leading-6 text-gray-500">
            毎日深夜にデータを保存します。保存先は管理画面から変更できます。
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          onClick={() => setEnabled((current) => !current)}
          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${enabled ? "bg-blue-600" : "bg-gray-300"}`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${enabled ? "translate-x-6" : "translate-x-1"}`}
          />
        </button>
      </div>

      <p className="mt-4 text-sm text-gray-600">現在の設定: {enabled ? "有効" : "無効"}</p>
    </div>
  );
};

export { DescriptiveSwitch };
export { DescriptiveSwitch as Example };
