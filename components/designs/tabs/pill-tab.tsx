"use client";

import { useState } from "react";

/**
 * ピルタブ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const tabs = [
  { id: "all", label: "すべて", content: "全ての項目を表示しています。" },
  { id: "unread", label: "未読", content: "まだ確認していない項目を表示しています。" },
  { id: "important", label: "重要", content: "重要に設定した項目を表示しています。" },
] as const;

const PillTab = () => {
  const [activeTabId, setActiveTabId] = useState<(typeof tabs)[number]["id"]>("all");
  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <div
        role="tablist"
        aria-label="ピル型タブ"
        className="flex flex-wrap gap-2 rounded-full bg-gray-100 p-1"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTabId(tab.id)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                isActive
                  ? "bg-white font-medium text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 text-sm text-gray-600">{activeTab.content}</div>
    </div>
  );
};

export { PillTab };
export { PillTab as Example };
