"use client";

/**
 * 外部リンク
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const ExternalLink = () => {
  return (
    <a
      href="/"
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 transition hover:text-sky-800"
    >
      ご利用ガイドを見る
      <span aria-hidden="true" className="text-xs">
        ↗
      </span>
    </a>
  );
};

export { ExternalLink };
export { ExternalLink as Example };
