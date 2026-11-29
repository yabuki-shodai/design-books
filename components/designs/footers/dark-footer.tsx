"use client";

import Link from "next/link";

/**
 * ダークフッター
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const footerLinks = [
  {
    label: "会社情報",
    href: "/company",
  },
  {
    label: "プライバシー",
    href: "/privacy",
  },
  {
    label: "お問い合わせ",
    href: "/contact",
  },
];

const DarkFooter = () => {
  return (
    <footer className="w-full border border-gray-200 bg-gray-900 px-5 py-5 text-white">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold">SDIBlog</p>
          <p className="text-sm text-gray-300">使いやすい UI パターンをまとめたサンプル集です。</p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-gray-300">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-white/10 pt-4 text-xs text-gray-400">
        <p>© 2026 SDIBlog</p>
      </div>
    </footer>
  );
};

export { DarkFooter };
export { DarkFooter as Example };
