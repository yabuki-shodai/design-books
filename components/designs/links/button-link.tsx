"use client";

import Link from "next/link";

/**
 * ボタン型リンク
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const ButtonLink = () => {
  return (
    <Link
      href="#"
      className="inline-flex items-center justify-center rounded-full bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
    >
      申し込みページへ進む
    </Link>
  );
};

export { ButtonLink };
export { ButtonLink as Example };
