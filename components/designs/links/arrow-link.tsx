"use client";

import Link from "next/link";

/**
 * 矢印付きリンク
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const ArrowLink = () => {
  return (
    <Link
      href="#"
      className="inline-flex items-center gap-2 text-sm font-medium text-gray-800 transition hover:text-sky-700"
    >
      詳細を見る
      <span aria-hidden="true">→</span>
    </Link>
  );
};

export { ArrowLink };
export { ArrowLink as Example };
