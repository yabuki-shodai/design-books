"use client";

/**
 * 引用テキスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const QuoteText = () => {
  return (
    <blockquote className="max-w-xl border-l-4 border-slate-300 pl-4 text-sm leading-7 text-slate-600">
      必要以上に飾らず、読みやすさを優先したテキスト設計のほうが、結果として長く使えることが多いです。
    </blockquote>
  );
};

export { QuoteText };
export { QuoteText as Example };
