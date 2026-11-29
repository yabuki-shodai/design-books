"use client";

/**
 * arrow.tsx
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

type Props = {
  direction: "left" | "right";
  color: string;
};

const Arrow = ({ direction, color }: Props) => {
  if (direction === "left") {
    return <span className={`text-3xl font-bold ${color}`}>＜</span>;
  }
  return <span className={`text-3xl font-bold ${color}`}>＞</span>;
};

export { Arrow };
