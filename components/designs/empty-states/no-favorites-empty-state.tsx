"use client";

/**
 * お気に入りなしの空状態
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const NoFavoritesEmptyState = ({
  onAction,
}: {
  onAction?: (action: string) => void;
} = {}) => {
  return (
    <div className="flex w-full flex-col items-center rounded-xl border border-dashed border-gray-200 bg-white px-6 py-10 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-lg text-amber-500">
        ☆
      </div>
      <p className="mt-4 text-base font-medium text-gray-900">お気に入りはまだありません</p>
      <p className="mt-2 text-sm leading-6 text-gray-500">
        気になる商品や記事を保存すると、ここからまとめて確認できます。
      </p>
      <button
        type="button"
        onClick={() => onAction?.("一覧を見る")}
        className="mt-5 rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-600"
      >
        一覧を見る
      </button>
    </div>
  );
};

export { NoFavoritesEmptyState };
export { NoFavoritesEmptyState as Example };
