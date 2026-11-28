"use client";
import { EmptyState } from "../empty-state";
import { useState } from "react";
export function EmptyStatePreview() {
  const [added, setAdded] = useState(false);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      {added ? (
        <div className="rounded-xl border p-6">
          <p className="text-sm">新しいノート</p>
          <button
            type="button"
            className="mt-4 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
            onClick={() => setAdded(false)}
          >
            項目を削除
          </button>
        </div>
      ) : (
        <EmptyState
          action={
            <button
              type="button"
              className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
              onClick={() => setAdded(true)}
            >
              ノートを追加
            </button>
          }
        />
      )}
    </div>
  );
}
