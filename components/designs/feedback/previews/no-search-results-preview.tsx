"use client";
import { NoSearchResults } from "../no-search-results";
import { useState } from "react";
export function NoSearchResultsPreview() {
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
        <NoSearchResults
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
