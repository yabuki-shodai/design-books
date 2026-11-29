"use client";

/**
 * 商品カード
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const ProductCard = ({
  onAction,
}: {
  onAction?: (action: string) => void;
} = {}) => {
  return (
    <article className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="h-40 bg-gray-100" />

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-gray-900">レザーショルダーバッグ</p>
            <p className="mt-1 text-xs text-gray-500">普段使いしやすいコンパクトサイズ</p>
          </div>
          <span className="rounded-full bg-green-50 px-2 py-1 text-xs text-green-700">
            在庫あり
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-semibold text-gray-900">¥12,800</p>
          <button
            type="button"
            onClick={() => onAction?.("カートに入れる")}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            カートに入れる
          </button>
        </div>
      </div>
    </article>
  );
};

export { ProductCard };
export { ProductCard as Example };
