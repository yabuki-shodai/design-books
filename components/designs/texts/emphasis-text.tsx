"use client";

/**
 * 強調テキスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const EmphasisText = () => {
  return (
    <p className="max-w-xl text-base leading-7 text-slate-700">
      今月は
      <span className="mx-1 rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-900">
        申込手数料が無料
      </span>
      になるキャンペーンを実施しています。
    </p>
  );
};

export { EmphasisText };
export { EmphasisText as Example };
