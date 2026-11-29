"use client";

/**
 * 商品テーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const products = [
  {
    sku: "SKU-10021",
    name: "レザーショルダーバッグ",
    price: "¥12,800",
    stock: "24",
    status: "公開中",
  },
  {
    sku: "SKU-10045",
    name: "ステンレスボトル 500ml",
    price: "¥2,980",
    stock: "8",
    status: "公開中",
  },
  {
    sku: "SKU-10102",
    name: "キャンバストート",
    price: "¥3,400",
    stock: "0",
    status: "在庫切れ",
  },
] as const;

const ProductTable = () => {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
      <table className="w-full text-left text-sm text-gray-600">
        <thead className="bg-gray-50 text-gray-500">
          <tr>
            <th className="px-4 py-3 font-medium">SKU</th>
            <th className="px-4 py-3 font-medium">商品名</th>
            <th className="px-4 py-3 font-medium">価格</th>
            <th className="px-4 py-3 font-medium">在庫数</th>
            <th className="px-4 py-3 font-medium">公開状態</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.sku} className="border-t border-gray-100">
              <td className="px-4 py-3 text-gray-900">{product.sku}</td>
              <td className="px-4 py-3">{product.name}</td>
              <td className="px-4 py-3">{product.price}</td>
              <td className="px-4 py-3">{product.stock}</td>
              <td className="px-4 py-3">{product.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export { ProductTable };
export { ProductTable as Example };
