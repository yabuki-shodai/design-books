"use client";

import { useState } from "react";

/**
 * ボックスタブ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const tabs = [
  { id: "profile", label: "プロフィール", content: "名前やメールアドレスを変更できます。" },
  { id: "security", label: "セキュリティ", content: "パスワードや二段階認証を設定できます。" },
  { id: "payment", label: "支払い方法", content: "登録済みのカード情報を確認できます。" },
] as const;

const BoxTab = () => {
  const [activeTabId, setActiveTabId] = useState<(typeof tabs)[number]["id"]>("profile");
  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-4">
      <div role="tablist" aria-label="ボックス型タブ" className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTabId(tab.id)}
              className={`rounded-lg border px-4 py-2 text-sm transition ${
                isActive
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-lg border border-gray-100 bg-gray-50 p-4 text-sm text-gray-600">
        {activeTab.content}
      </div>
    </div>
  );
};

export { BoxTab };
export { BoxTab as Example };
