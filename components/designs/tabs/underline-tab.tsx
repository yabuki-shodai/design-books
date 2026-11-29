"use client";

import { useState } from "react";

/**
 * 下線タブ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const tabs = [
  { id: "news", label: "お知らせ", content: "サービスからのお知らせを表示します。" },
  { id: "update", label: "更新情報", content: "機能追加や改善内容を表示します。" },
  { id: "maintenance", label: "メンテナンス", content: "定期メンテナンスの予定を表示します。" },
] as const;

const UnderlineTab = () => {
  const [activeTabId, setActiveTabId] = useState<(typeof tabs)[number]["id"]>("news");
  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <div role="tablist" aria-label="下線付きタブ" className="flex gap-6 border-b border-gray-200">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTabId(tab.id)}
              className={`border-b-2 px-1 py-3 text-sm transition ${
                isActive
                  ? "border-blue-600 font-medium text-gray-900"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="pt-4 text-sm text-gray-600">{activeTab.content}</div>
    </div>
  );
};

export { UnderlineTab };
export { UnderlineTab as Example };
