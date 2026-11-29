"use client";

/**
 * グラデーション区切り線
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const GradientDivider = () => {
  return (
    <div className="h-px w-full bg-linear-to-r from-transparent via-blue-400 to-transparent" />
  );
};

export { GradientDivider };
export { GradientDivider as Example };
