"use client";

import { DotGothic16 } from "next/font/google";

/**
 * ドットゴシックキャプションテキスト
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const dotGothic16 = DotGothic16({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const DotGothic16Caption = () => {
  return <div className={`${dotGothic16.className} text-black font-bold text-xl`}>テキスト</div>;
};

export { DotGothic16Caption };
export { DotGothic16Caption as Example };
