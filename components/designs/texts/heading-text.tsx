"use client";

/**
 * 見出しテキスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const HeadingText = () => {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium tracking-[0.18em] text-emerald-600">SECTION TITLE</p>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
        伝えたい内容を短く強く見せる見出し
      </h2>
    </div>
  );
};

export { HeadingText };
export { HeadingText as Example };
