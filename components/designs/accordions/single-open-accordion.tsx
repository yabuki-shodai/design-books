"use client";

import { useState } from "react";

/**
 * 単一展開アコーディオン
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const singleOpenItems = [
  {
    id: "usage",
    title: "利用開始までの流れ",
    content: "会員登録後にプランを選択すると、すぐに利用を開始できます。",
  },
  {
    id: "billing",
    title: "請求のタイミング",
    content: "月額プランは毎月1日に自動で決済されます。",
  },
  {
    id: "plan",
    title: "プラン変更",
    content: "次回更新日までに設定すると、次の請求タイミングから反映されます。",
  },
] as const;

function toggleAccordionIds<T extends string>(
  current: readonly T[],
  id: T,
  {
    mode = "multiple",
    collapsible = true,
  }: {
    mode?: "single" | "multiple";
    collapsible?: boolean;
  } = {},
): T[] {
  if (current.includes(id)) {
    return !collapsible && current.length === 1
      ? [...current]
      : current.filter((value) => value !== id);
  }
  return mode === "single" ? [id] : [...current, id];
}

const SingleOpenAccordion = () => {
  const [openId, setOpenId] = useState<(typeof singleOpenItems)[number]["id"] | null>("usage");
  const toggleItem = (itemId: (typeof singleOpenItems)[number]["id"]) => {
    setOpenId(
      (current) =>
        toggleAccordionIds(current ? [current] : [], itemId, { mode: "single" })[0] ?? null,
    );
  };
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white">
      {singleOpenItems.map((item, index) => {
        const isOpen = item.id === openId;
        return (
          <div key={item.id} className={index === 0 ? "" : "border-t border-gray-100"}>
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-sm font-medium text-gray-900">{item.title}</span>
              <span
                className={`text-xs text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
              >
                ▼
              </span>
            </button>

            {isOpen ? (
              <div className="px-5 pb-4 text-sm leading-6 text-gray-600">{item.content}</div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

export { SingleOpenAccordion };
export { SingleOpenAccordion as Example };
