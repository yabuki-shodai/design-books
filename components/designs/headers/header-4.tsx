"use client";

import Link from "next/link";

/**
 * ヘッダー4
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const navigationItems = [
  { href: "/service", label: "サービス" },
  { href: "/news", label: "お知らせ" },
  { href: "/company", label: "会社情報" },
];

const Header4 = () => {
  return (
    <header className="w-full bg-transparent py-2 px-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="inline-flex w-fit items-center gap-3 rounded-full bg-slate-900 px-5 py-3 text-white">
          <div>
            <p className="text-xl font-semibold">SDI株式会社</p>
          </div>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-2 shadow-sm ring-1 ring-gray-200">
          <nav className="flex items-center gap-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-100 hover:text-gray-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
          >
            お問い合わせ
          </Link>
        </div>
      </div>
    </header>
  );
};

export { Header4 };
export { Header4 as Example };
