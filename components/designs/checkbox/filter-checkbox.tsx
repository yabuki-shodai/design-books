"use client";

import { useState } from "react";

/**
 * 絞り込みチェックボックス
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type FilterOption = {
  id: string;
  label: string;
  count: number;
};

const options: FilterOption[] = [
  { id: "available", label: "空きあり", count: 18 },
  { id: "today", label: "本日予約可", count: 7 },
  { id: "coupon", label: "クーポン対象", count: 12 },
  { id: "women", label: "女性スタッフ対応", count: 9 },
];

const FilterCheckbox = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(["available"]);
  const toggleOption = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <p className="mb-4 text-sm font-medium text-gray-900">絞り込み条件</p>
      <div className="space-y-3">
        {options.map((option) => (
          <label
            key={option.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-gray-100 px-3 py-2.5"
          >
            <span className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={selectedIds.includes(option.id)}
                onChange={() => toggleOption(option.id)}
                className="h-4 w-4 rounded border-gray-300 text-green-600"
              />
              <span className="text-sm text-gray-700">{option.label}</span>
            </span>
            <span className="text-xs text-gray-500">{option.count}件</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export { FilterCheckbox };
export { FilterCheckbox as Example };
