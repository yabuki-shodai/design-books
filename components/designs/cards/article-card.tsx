"use client";

/**
 * 記事カード
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const ArticleCard = () => {
  return (
    <article className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="h-36 bg-slate-100" />

      <div className="space-y-3 p-4">
        <div className="space-y-2">
          <p className="text-xs text-gray-500">2026年3月29日</p>
          <h3 className="text-base font-semibold leading-6 text-gray-900">
            新しい予約機能を追加しました
          </h3>
          <p className="text-sm leading-6 text-gray-600">
            予約日時の変更やキャンセルが、マイページから行えるようになりました。
          </p>
        </div>

        <a
          href="#"
          className="inline-flex text-sm font-medium text-blue-600 transition hover:text-blue-700"
        >
          記事を読む
        </a>
      </div>
    </article>
  );
};

export { ArticleCard };
export { ArticleCard as Example };
