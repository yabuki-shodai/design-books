"use client";

/**
 * 投稿なしの空状態
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const NoPostsEmptyState = ({
  onAction,
}: {
  onAction?: (action: string) => void;
} = {}) => {
  return (
    <div className="flex w-full flex-col items-center rounded-xl border border-gray-200 bg-white px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-lg text-green-500">
        ✎
      </div>
      <p className="mt-4 text-base font-medium text-gray-900">投稿された記事はまだありません</p>
      <p className="mt-2 text-sm leading-6 text-gray-500">
        最初の記事を公開すると、一覧ページに表示されるようになります。
      </p>
      <button
        type="button"
        onClick={() => onAction?.("記事を作成する")}
        className="mt-5 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
      >
        記事を作成する
      </button>
    </div>
  );
};

export { NoPostsEmptyState };
export { NoPostsEmptyState as Example };
