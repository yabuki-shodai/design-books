"use client";

import { useState, useId } from "react";
import Link from "next/link";

/**
 * ヘッダー2
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const defaultNavigationItems = [
  { href: "/", label: "プロダクト" },
  { href: "/pricing", label: "料金" },
  { href: "/docs", label: "ドキュメント" },
];

const Header2 = ({
  items = defaultNavigationItems,
  onContact,
}: {
  items?: {
    href: string;
    label: string;
  }[];
  onContact?: () => void;
} = {}) => {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  return (
    <header className="w-full border border-gray-200 bg-white px-5 py-4 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-gray-900">SDI UI Books</p>
            <p className="text-xs text-gray-500">UI パターン集</p>
          </div>

          <button
            type="button"
            className="inline-flex h-9 items-center justify-center rounded-full border border-gray-200 px-4 text-sm text-gray-700 transition hover:bg-gray-50 md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            メニュー
          </button>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5">
          <nav
            id={menuId}
            className={`${open ? "flex" : "hidden"} items-center gap-5 text-sm text-gray-600 md:flex`}
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="transition hover:text-gray-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="inline-flex h-9 items-center justify-center rounded-full bg-gray-900 px-4 text-sm font-medium text-white transition hover:bg-black"
            onClick={onContact}
          >
            お問い合わせ
          </button>
        </div>
      </div>
    </header>
  );
};

export { Header2 };
export { Header2 as Example };
