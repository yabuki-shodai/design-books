"use client";

import { useState } from "react";

/**
 * 公開スイッチ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const PublishSwitch = () => {
  const [published, setPublished] = useState(true);
  return (
    <div className="flex w-full items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white px-4 py-4">
      <div>
        <p className="text-sm font-medium text-gray-900">公開設定</p>
        <p className="mt-1 text-sm text-gray-500">
          {published ? "現在は公開中です。" : "現在は非公開です。"}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">{published ? "公開" : "非公開"}</span>
        <button
          type="button"
          role="switch"
          aria-checked={published}
          onClick={() => setPublished((current) => !current)}
          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${published ? "bg-green-600" : "bg-gray-300"}`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${published ? "translate-x-6" : "translate-x-1"}`}
          />
        </button>
      </div>
    </div>
  );
};

export { PublishSwitch };
export { PublishSwitch as Example };
