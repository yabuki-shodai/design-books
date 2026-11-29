"use client";

import { useState } from "react";
import { FileText, Bell, Settings } from "lucide-react";

/**
 * アイコンタブ
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const tabs = [
  {
    id: "overview",
    label: "概要",
    content: "契約内容や利用状況を確認できます。",
    icon: FileText,
  },
  {
    id: "notifications",
    label: "通知",
    content: "メール通知やアプリ通知の設定を変更できます。",
    icon: Bell,
  },
  {
    id: "settings",
    label: "設定",
    content: "表示設定や基本設定を変更できます。",
    icon: Settings,
  },
] as const;

const IconTab = () => {
  const [activeTabId, setActiveTabId] = useState<(typeof tabs)[number]["id"]>("overview");
  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <div role="tablist" aria-label="アイコン付きタブ" className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTabId(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition ${
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={2} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 text-sm text-gray-600">{activeTab.content}</div>
    </div>
  );
};

export { IconTab };
export { IconTab as Example };
