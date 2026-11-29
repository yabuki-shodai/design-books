"use client";

/**
 * 商品カードグリッドリスト
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const products = [
  {
    name: "リネンブレンドシャツ",
    description: "風通しが良く、春先から初夏まで着やすい軽めの素材感です。",
    price: "¥6,800",
    status: "在庫あり",
  },
  {
    name: "レザーショルダーバッグ",
    description: "必需品がきれいに収まるサイズで、通勤にも休日にも使えます。",
    price: "¥12,800",
    status: "残りわずか",
  },
  {
    name: "セラミックマグカップ",
    description: "口当たりがなめらかで、毎日使いやすい定番のフォルムです。",
    price: "¥2,400",
    status: "予約受付中",
  },
  {
    name: "キャンバストートバッグ",
    description: "A4 サイズが収まり、日常使いしやすい厚手のキャンバス生地です。",
    price: "¥4,200",
    status: "在庫あり",
  },
  {
    name: "ウールブレンドストール",
    description: "軽さを残しつつ首元にしっかり暖かさを出せる、季節の変わり目向けです。",
    price: "¥5,900",
    status: "残りわずか",
  },
] as const;

const getStatusClassName = (status: string) => {
  if (status === "在庫あり") return "bg-green-50 text-green-700";
  if (status === "残りわずか") return "bg-amber-50 text-amber-700";
  return "bg-blue-50 text-blue-700";
};

const ProductCardGridList = ({
  onAction,
}: {
  onAction?: (action: string) => void;
} = {}) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {products.map((product, index) => (
        <article
          key={`${product.name}-${product.price}`}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white"
        >
          <div className="flex h-28 items-end bg-gradient-to-br from-gray-100 via-white to-gray-200 p-4">
            <span className="text-xs text-gray-500">ITEM {index + 1}</span>
          </div>

          <div className="space-y-4 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold leading-6 text-gray-900">{product.name}</h3>
                <p className="text-sm leading-6 text-gray-600">{product.description}</p>
              </div>

              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${getStatusClassName(product.status)}`}
              >
                {product.status}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <p className="text-lg font-semibold text-gray-900">{product.price}</p>
              <button
                type="button"
                onClick={() => onAction?.("カートに入れる")}
                className="rounded-lg bg-gray-900 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-gray-700"
              >
                カートに入れる
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export { ProductCardGridList };
export { ProductCardGridList as Example };
