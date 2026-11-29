"use client";

import { DotGothic16 } from "next/font/google";

/**
 * ドットゴシック見出しテキスト
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const dotGothic16 = DotGothic16({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const DotGothic16Heading = () => {
  return (
    <div className={`${dotGothic16.className} text-center text-2xl text-slate-900`}>テキスト</div>
  );
};

export { DotGothic16Heading };
export { DotGothic16Heading as Example };
