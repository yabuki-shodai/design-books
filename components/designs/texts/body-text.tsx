"use client";

/**
 * 本文テキスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const BodyText = () => {
  return (
    <p className="max-w-xl text-base leading-7 text-slate-600">
      読みやすい本文は、文字サイズだけでなく行間の設計も重要です。詰まりすぎず、
      間延びしすぎないバランスにすると、長めの説明でも視線が流れやすくなります。
    </p>
  );
};

export { BodyText };
export { BodyText as Example };
