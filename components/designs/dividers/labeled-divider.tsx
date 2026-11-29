"use client";

/**
 * ラベル付き区切り線
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const LabeledDivider = () => {
  return (
    <div className="flex w-full items-center gap-4">
      <div className="h-px flex-1 bg-gray-200" />
      <span className="text-sm text-gray-500">または</span>
      <div className="h-px flex-1 bg-gray-200" />
    </div>
  );
};

export { LabeledDivider };
export { LabeledDivider as Example };
