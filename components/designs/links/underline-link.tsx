"use client";

import Link from "next/link";

/**
 * 下線リンク
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const UnderlineLink = () => {
  return (
    <Link
      href="#"
      className="text-sm font-medium text-sky-700 underline decoration-sky-300 underline-offset-4 transition hover:text-sky-800"
    >
      利用規約を確認する
    </Link>
  );
};

export { UnderlineLink };
export { UnderlineLink as Example };
