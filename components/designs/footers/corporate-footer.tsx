"use client";

import Link from "next/link";

/**
 * コーポレートフッター
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const companyLinks = [
  { href: "/company", label: "会社概要" },
  { href: "/recruit", label: "採用情報" },
  { href: "/news", label: "お知らせ" },
  { href: "/contact", label: "お問い合わせ" },
];

const CorporateFooter = () => {
  return (
    <footer className="w-full border border-gray-200 bg-white px-6 py-6">
      <div className="flex flex-col gap-8 md:flex-row md:justify-between">
        <div className="max-w-sm space-y-3">
          <div>
            <p className="text-base font-semibold text-gray-900">SDIBlog</p>
            <p className="text-sm text-gray-500">Corporate Site Footer</p>
          </div>

          <div className="space-y-1 text-sm text-gray-600">
            <p>〒150-0001 東京都渋谷区神宮前 1-2-3</p>
            <p>03-1234-5678</p>
            <p>平日 10:00 - 18:00</p>
          </div>
        </div>

        <div className="grid gap-6 text-sm text-gray-600 sm:grid-cols-2">
          <div className="space-y-3">
            <p className="font-medium text-gray-900">企業情報</p>
            <div className="flex flex-col gap-2">
              {companyLinks.map((link) => (
                <Link key={link.href} href={link.href} className="transition hover:text-gray-900">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-medium text-gray-900">ポリシー</p>
            <div className="flex flex-col gap-2">
              <Link href="/privacy" className="transition hover:text-gray-900">
                プライバシーポリシー
              </Link>
              <Link href="/terms" className="transition hover:text-gray-900">
                利用規約
              </Link>
              <Link href="/security" className="transition hover:text-gray-900">
                情報セキュリティ方針
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-gray-100 pt-4 text-xs text-gray-500">
        <p>© 2026 SDIBlog. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export { CorporateFooter };
export { CorporateFooter as Example };
