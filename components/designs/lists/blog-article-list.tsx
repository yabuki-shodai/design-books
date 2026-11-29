"use client";

/**
 * ブログ記事リスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const articles = [
  {
    category: "機能追加",
    title: "予約変更の受付期限を設定できるようになりました",
    summary:
      "予約日の前日まで変更を受け付けるなど、運用に合わせて受付期限を設定できるようになりました。",
    date: "2026/03/29",
    readTime: "3分で読めます",
  },
  {
    category: "使い方",
    title: "初めて利用する方向けの設定ガイドを公開しました",
    summary: "予約枠の作成、受付時間、通知設定まで、最初に確認したい手順をまとめています。",
    date: "2026/03/26",
    readTime: "5分で読めます",
  },
  {
    category: "運営より",
    title: "4月のサポート対応時間について",
    summary: "電話受付時間と、メール返信の目安時間を更新しました。お問い合わせ前にご確認ください。",
    date: "2026/03/22",
    readTime: "2分で読めます",
  },
] as const;

const BlogArticleList = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white">
      {articles.map((article, index) => (
        <article
          key={`${article.date}-${article.title}`}
          className={`px-5 py-5 ${index === 0 ? "" : "border-t border-gray-100"} md:flex md:gap-5`}
        >
          <div className="mb-4 h-28 rounded-lg bg-gray-100 md:mb-0 md:w-44 md:shrink-0" />

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-blue-600">{article.category}</span>
              <span className="text-xs text-gray-500">{article.date}</span>
            </div>

            <h3 className="mt-2 text-base font-semibold leading-7 text-gray-900">
              {article.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">{article.summary}</p>

            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="text-xs text-gray-500">{article.readTime}</span>
              <a
                href="#"
                className="inline-flex text-sm font-medium text-blue-600 transition hover:text-blue-700"
              >
                記事を読む
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export { BlogArticleList };
export { BlogArticleList as Example };
