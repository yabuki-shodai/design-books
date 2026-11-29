"use client";

/**
 * 記事カードグリッドリスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const articles = [
  {
    category: "機能追加",
    title: "回数券プランの購入履歴を一覧で確認できるようになりました",
    summary:
      "購入日や利用状況、残り回数までまとめて確認できるようにし、問い合わせ前の確認をしやすくしました。",
    date: "2026/03/29",
  },
  {
    category: "使い方",
    title: "初期設定で見落としやすい通知項目をまとめました",
    summary:
      "メール通知、前日リマインド、担当者向け通知など、運用前に見ておきたい設定を整理しています。",
    date: "2026/03/26",
  },
  {
    category: "運営より",
    title: "4月のアップデート予定を先に公開しています",
    summary:
      "予約枠の並び替えや来店メモ機能など、次回リリースで予定している改善内容を掲載しています。",
    date: "2026/03/22",
  },
  {
    category: "活用事例",
    title: "少人数サロンでの予約導線の整え方を紹介しています",
    summary:
      "受付時間の見せ方やメニュー整理など、実際の運用で調整しやすかったポイントをまとめました。",
    date: "2026/03/18",
  },
  {
    category: "お知らせ",
    title: "メンテナンス実施予定のお知らせ",
    summary:
      "深夜帯に一部の管理画面機能が利用しづらくなる見込みです。実施時間と影響範囲を案内しています。",
    date: "2026/03/15",
  },
] as const;

const ArticleCardGridList = () => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {articles.map((article) => (
        <article
          key={`${article.date}-${article.title}`}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white"
        >
          <div className="h-28 bg-gradient-to-br from-slate-100 via-white to-slate-200" />

          <div className="space-y-3 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-700">
                {article.category}
              </span>
              <span className="text-xs text-gray-500">{article.date}</span>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold leading-6 text-gray-900">{article.title}</h3>
              <p className="text-sm leading-6 text-gray-600">{article.summary}</p>
            </div>

            <a
              href="#"
              className="inline-flex text-sm font-medium text-blue-600 transition hover:text-blue-700"
            >
              記事を読む
            </a>
          </div>
        </article>
      ))}
    </div>
  );
};

export { ArticleCardGridList };
export { ArticleCardGridList as Example };
