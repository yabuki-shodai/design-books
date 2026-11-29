"use client";

/**
 * 横スクロールテーブル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const orders = [
  {
    orderId: "OD-240329-001",
    customer: "株式会社青山企画",
    person: "山田 花子",
    plan: "スタンダード",
    amount: "¥49,800",
    invoice: "請求済み",
    payment: "入金待ち",
    updatedAt: "2026/03/29 10:12",
  },
  {
    orderId: "OD-240329-002",
    customer: "有限会社みどり商会",
    person: "佐藤 健",
    plan: "ライト",
    amount: "¥19,800",
    invoice: "請求済み",
    payment: "入金確認",
    updatedAt: "2026/03/29 09:08",
  },
  {
    orderId: "OD-240328-014",
    customer: "株式会社西川フーズ",
    person: "鈴木 美咲",
    plan: "プレミアム",
    amount: "¥98,000",
    invoice: "未発行",
    payment: "確認前",
    updatedAt: "2026/03/28 17:40",
  },
] as const;

const HorizontalScrollTable = () => {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full min-w-[68rem] text-left text-sm text-gray-600">
        <thead className="bg-gray-50 text-gray-500">
          <tr>
            <th className="px-4 py-3 font-medium">受注番号</th>
            <th className="px-4 py-3 font-medium">会社名</th>
            <th className="px-4 py-3 font-medium">担当者</th>
            <th className="px-4 py-3 font-medium">プラン</th>
            <th className="px-4 py-3 font-medium">請求金額</th>
            <th className="px-4 py-3 font-medium">請求状況</th>
            <th className="px-4 py-3 font-medium">入金状況</th>
            <th className="px-4 py-3 font-medium">最終更新</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.orderId} className="border-t border-gray-100">
              <td className="px-4 py-3 text-gray-900">{order.orderId}</td>
              <td className="px-4 py-3">{order.customer}</td>
              <td className="px-4 py-3">{order.person}</td>
              <td className="px-4 py-3">{order.plan}</td>
              <td className="px-4 py-3">{order.amount}</td>
              <td className="px-4 py-3">{order.invoice}</td>
              <td className="px-4 py-3">{order.payment}</td>
              <td className="px-4 py-3">{order.updatedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export { HorizontalScrollTable };
export { HorizontalScrollTable as Example };
