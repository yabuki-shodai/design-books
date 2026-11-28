"use client";

import { useState } from "react";
import { toggleAccordionIds } from "./accordion-state";

const menuItems = [
  {
    id: "account",
    title: "アカウント設定",
    links: ["プロフィール", "メールアドレス変更", "パスワード変更"],
  },
  {
    id: "payment",
    title: "支払い情報",
    links: ["お支払い方法", "請求履歴", "領収書"],
  },
  {
    id: "help",
    title: "サポート",
    links: ["よくある質問", "お問い合わせ", "利用ガイド"],
  },
] as const;

export const MenuAccordion = () => {
  const [openId, setOpenId] = useState<(typeof menuItems)[number]["id"] | null>("account");

  const toggleItem = (itemId: (typeof menuItems)[number]["id"]) => {
    setOpenId(
      (current) =>
        toggleAccordionIds(current ? [current] : [], itemId, { mode: "single" })[0] ?? null,
    );
  };

  return (
    <nav className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-3">
      <div className="space-y-2">
        {menuItems.map((item) => {
          const isOpen = item.id === openId;

          return (
            <div key={item.id} className="rounded-lg border border-gray-100 bg-gray-50">
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <span className="text-sm font-medium text-gray-900">{item.title}</span>
                <span
                  className={`text-xs text-gray-400 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {isOpen ? (
                <div className="border-t border-gray-100 px-4 py-2">
                  <div className="flex flex-col">
                    {item.links.map((link) => (
                      <a
                        key={link}
                        href="#"
                        className="rounded-md px-2 py-2 text-sm text-gray-600 transition hover:bg-white hover:text-gray-900"
                      >
                        {link}
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </nav>
  );
};
