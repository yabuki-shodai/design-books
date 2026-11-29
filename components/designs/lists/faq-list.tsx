"use client";

/**
 * FAQリスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const faqItems = [
  {
    question: "予約の変更はいつまでできますか？",
    answer: "予約日前日の18時まで、マイページから変更できます。",
  },
  {
    question: "支払い方法は何がありますか？",
    answer: "クレジットカード、銀行振込、請求書払いに対応しています。",
  },
  {
    question: "領収書はどこから確認できますか？",
    answer: "お支払い完了後に、利用履歴ページからダウンロードできます。",
  },
] as const;

const FaqList = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white">
      {faqItems.map((item, index) => (
        <div
          key={item.question}
          className={`px-5 py-5 ${index === 0 ? "" : "border-t border-gray-100"}`}
        >
          <p className="text-sm font-medium text-gray-900">Q. {item.question}</p>
          <p className="mt-3 text-sm leading-6 text-gray-600">A. {item.answer}</p>
        </div>
      ))}
    </div>
  );
};

export { FaqList };
export { FaqList as Example };
