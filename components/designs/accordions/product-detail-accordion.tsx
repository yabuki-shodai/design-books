"use client";

import { useState } from "react";

/**
 * 商品詳細アコーディオン
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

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

const productItems = [
  {
    id: "description",
    title: "商品説明",
    content:
      "軽量で持ち運びしやすく、普段使いしやすいサイズ感です。通勤や短時間の外出にも向いています。",
  },
  {
    id: "shipping",
    title: "配送について",
    content:
      "ご注文確定後、2〜4営業日で発送します。離島や一部地域は到着までお時間をいただく場合があります。",
  },
  {
    id: "return",
    title: "返品・交換について",
    content: "未使用かつ商品到着後7日以内であれば、返品または交換を受け付けています。",
  },
] as const;

const ProductDetailAccordion = () => {
  const [openIds, setOpenIds] = useState<string[]>(["description"]);
  const toggleItem = (itemId: string) => {
    setOpenIds((current) => toggleAccordionIds(current, itemId));
  };
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white">
      {productItems.map((item, index) => {
        const isOpen = openIds.includes(item.id);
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

export { ProductDetailAccordion };
export { ProductDetailAccordion as Example };
