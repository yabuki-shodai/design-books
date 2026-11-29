"use client";

import { useState } from "react";

/**
 * 一括選択チェックボックス
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type Item = {
  id: number;
  name: string;
  checked: boolean;
};

const initialItems: Item[] = [
  { id: 1, name: "4月1日 予約確認メール", checked: true },
  { id: 2, name: "4月2日 新規問い合わせ", checked: false },
  { id: 3, name: "4月3日 支払い完了通知", checked: false },
];

const BulkSelectCheckbox = () => {
  const [items, setItems] = useState(initialItems);
  const allChecked = items.every((item) => item.checked);
  const toggleAll = (checked: boolean) => {
    setItems((current) => current.map((item) => ({ ...item, checked })));
  };
  const toggleItem = (id: number) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)),
    );
  };
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={allChecked}
            onChange={(event) => toggleAll(event.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-blue-600"
          />
          <span className="text-sm font-medium text-gray-900">すべて選択</span>
        </label>
        <p className="text-xs text-gray-500">
          {items.filter((item) => item.checked).length}件選択中
        </p>
      </div>

      <div className="divide-y divide-gray-100">
        {items.map((item) => (
          <label key={item.id} className="flex items-center gap-3 px-4 py-3">
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => toggleItem(item.id)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600"
            />
            <span className="text-sm text-gray-700">{item.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export { BulkSelectCheckbox };
export { BulkSelectCheckbox as Example };
