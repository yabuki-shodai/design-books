"use client";

import { useState } from "react";

/**
 * 通知スイッチ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const NotificationSwitch = () => {
  const [enabled, setEnabled] = useState(false);
  return (
    <div className="flex w-full items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white px-4 py-4">
      <div>
        <p className="text-sm font-medium text-gray-900">プッシュ通知</p>
        <p className="mt-1 text-sm text-gray-500">予約の変更があったときに通知します。</p>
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
  );
};

export { NotificationSwitch };
export { NotificationSwitch as Example };
