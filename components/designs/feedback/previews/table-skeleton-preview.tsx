"use client";
import { TableSkeleton } from "../table-skeleton";
import { useState } from "react";
export function TableSkeletonPreview() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      {loading ? (
        <TableSkeleton />
      ) : (
        <div>
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th scope="col" className="border-b p-3">
                  氏名
                </th>
                <th scope="col" className="border-b p-3">
                  部署
                </th>
                <th scope="col" className="border-b p-3">
                  状態
                </th>
              </tr>
            </thead>
            <tbody>
              {["田中 花子", "佐藤 一郎", "鈴木 美咲"].map((x) => (
                <tr key={x}>
                  <th scope="row" className="border-b p-3 font-normal">
                    {x}
                  </th>
                  <td className="border-b p-3">制作部</td>
                  <td className="border-b p-3">在籍</td>
                </tr>
              ))}
            </tbody>
          </table>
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
