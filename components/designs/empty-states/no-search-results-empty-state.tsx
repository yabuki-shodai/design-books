"use client";

import { type ReactNode, useState } from "react";
import { Search } from "lucide-react";

/**
 * 検索結果なしの空状態
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const NoSearchResultsEmptyState = ({
  title = "検索条件に一致する結果がありません",
  message = "キーワードや絞り込み条件を変更して、もう一度お試しください。",
  action,
  onAction,
  className = "",
}: {
  onAction?: (action: string) => void;
  title?: string;
  message?: ReactNode;
  action?: ReactNode;
  className?: string;
} = {}) => {
  return (
    <div
      role="status"
      className={`flex w-full flex-col items-center rounded-xl border border-gray-200 bg-white px-6 py-10 text-center ${className}`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-lg text-gray-500">
        <Search aria-hidden="true" className="size-5" />
      </div>
      <p className="mt-4 text-base font-medium text-gray-900">{title}</p>
      <p className="mt-2 text-sm leading-6 text-gray-500">{message}</p>
      {action ?? (
        <button
          type="button"
          onClick={() => onAction?.("条件を見直す")}
          className="mt-5 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          条件を見直す
        </button>
      )}
    </div>
  );
};

function NoSearchResultsPreview() {
  const [query, setQuery] = useState("該当しないキーワード");
  const items = ["デザインの基本", "配色のノート", "レイアウト集"].filter((x) => x.includes(query));
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <label className="block text-sm">
        ノートを検索
        <input
          className="mt-2 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      {items.length ? (
        <ul className="divide-y rounded-lg border">
          {items.map((x) => (
            <li key={x} className="p-4 text-sm">
              {x}
            </li>
          ))}
        </ul>
      ) : (
        <NoSearchResultsEmptyState
          action={
            <button
              type="button"
              className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
              onClick={() => setQuery("")}
            >
              検索条件をクリア
            </button>
          }
        />
      )}
    </div>
  );
}

export { NoSearchResultsEmptyState };
export { NoSearchResultsPreview as Example };
