"use client";

/**
 * 記事履歴タイムライン
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const articles = [
  { year: "2022", title: "サービス公開", description: "予約受付機能を公開しました。" },
  { year: "2023", title: "会員機能を追加", description: "マイページと履歴確認に対応しました。" },
  {
    year: "2024",
    title: "事業者向け管理画面を公開",
    description: "運営向けの一覧と分析機能を追加しました。",
  },
  { year: "2025", title: "アプリ版を公開", description: "通知確認と予約変更に対応しました。" },
] as const;

const ArticleHistoryTimeline = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="space-y-5">
        {articles.map((article, index) => {
          const isLast = index === articles.length - 1;
          return (
            <div key={article.year} className="flex gap-5">
              <div className="w-14 text-sm font-semibold text-gray-400">{article.year}</div>
              <div className="flex flex-1 gap-4">
                <div className="flex flex-col items-center">
                  <div className="h-3 w-3 rounded-full bg-blue-500" />
                  {isLast ? null : <div className="mt-2 h-full w-px bg-gray-200" />}
                </div>
                <div className="pb-2">
                  <p className="text-sm font-medium text-gray-900">{article.title}</p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{article.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { ArticleHistoryTimeline };
export { ArticleHistoryTimeline as Example };
