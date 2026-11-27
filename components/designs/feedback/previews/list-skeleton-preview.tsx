"use client";
import { ListSkeleton } from "../list-skeleton";
import { useState } from "react";
export function ListSkeletonPreview() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      {loading ? (
        <ListSkeleton />
      ) : (
        <div>
          <ul className="divide-y rounded-xl border border-neutral-200">
            {["企画書.pdf", "画面設計.fig", "議事録.txt"].map((x) => (
              <li key={x} className="p-4 text-sm">
                {x}
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        type="button"
        className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
        onClick={() => setLoading(!loading)}
      >
        {loading ? "コンテンツを表示" : "読み込み状態を表示"}
      </button>
    </div>
  );
}
