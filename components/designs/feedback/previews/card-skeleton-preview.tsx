"use client";
import { CardSkeleton } from "../card-skeleton";
import { useState } from "react";
export function CardSkeletonPreview() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      {loading ? (
        <CardSkeleton />
      ) : (
        <div>
          <article className="overflow-hidden rounded-xl border border-neutral-200 p-4">
            <div className="aspect-video rounded-lg bg-neutral-200" />
            <h3 className="mt-4 font-semibold">デザインの基本原則</h3>
            <p className="mt-2 text-sm text-neutral-500">
              余白と文字の配置を整理するためのノート。
            </p>
          </article>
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
