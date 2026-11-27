"use client";

import { useState } from "react";
import { toggleAccordionIds } from "./accordion-state";

type FaqItem = {
  id: string;
  title: string;
  content: string;
};

const defaultFaqItems: FaqItem[] = [
  {
    id: "cancel",
    title: "予約のキャンセルはできますか？",
    content: "マイページの予約一覧から、前日までキャンセルできます。",
  },
  {
    id: "receipt",
    title: "領収書は発行できますか？",
    content: "お支払い完了後に、利用明細ページからダウンロードできます。",
  },
  {
    id: "support",
    title: "問い合わせの返信はどのくらいで届きますか？",
    content: "通常は2営業日以内を目安にご案内しています。",
  },
] as const;

type FaqAccordionProps = {
  items?: FaqItem[];
  boderColor?:
    | "gray"
    | "blue"
    | "green"
    | "red"
    | "yellow"
    | "purple"
    | "pink"
    | "orange"
    | "brown"
    | "gray-dark"
    | "blue-dark"
    | "green-dark"
    | "red-dark"
    | "yellow-dark"
    | "purple-dark"
    | "pink-dark"
    | "orange-dark"
    | "brown-dark";
};

const borderColors = {
  gray: "border-gray-200",
  blue: "border-blue-200",
  green: "border-green-200",
  red: "border-red-200",
  yellow: "border-yellow-200",
  purple: "border-purple-200",
  pink: "border-pink-200",
  orange: "border-orange-200",
  brown: "border-amber-200",
  "gray-dark": "border-gray-700",
  "blue-dark": "border-blue-700",
  "green-dark": "border-green-700",
  "red-dark": "border-red-700",
  "yellow-dark": "border-yellow-700",
  "purple-dark": "border-purple-700",
  "pink-dark": "border-pink-700",
  "orange-dark": "border-orange-700",
  "brown-dark": "border-amber-700",
} satisfies Record<NonNullable<FaqAccordionProps["boderColor"]>, string>;

export const FaqAccordion = ({
  items = defaultFaqItems,
  boderColor = "gray",
}: FaqAccordionProps) => {
  const [openIds, setOpenIds] = useState<string[]>(["cancel"]);

  const toggleItem = (itemId: string) => {
    setOpenIds((current) => toggleAccordionIds(current, itemId));
  };

  return (
    <div className="w-full">
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);

        return (
          <div
            key={item.id}
            className={index === 0 ? "" : `border-t-2 ${borderColors[boderColor]}`}
          >
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-4 px-5 py-4 text-left"
            >
              <span className="text-xl font-bold text-gray-900">0{index + 1}.</span>
              <span className="text-base font-medium text-gray-900">{item.title}</span>
              <span
                className={`text-xs text-gray-400 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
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
