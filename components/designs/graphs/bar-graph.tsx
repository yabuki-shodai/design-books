"use client";

/**
 * 棒グラフ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const monthlySales = [
  { month: "1月", amount: 124 },
  { month: "2月", amount: 138 },
  { month: "3月", amount: 156 },
  { month: "4月", amount: 149 },
  { month: "5月", amount: 171 },
  { month: "6月", amount: 188 },
] as const;

const maxAmount = Math.max(...monthlySales.map((item) => item.amount));

const BarGraph = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-900">月別売上</p>
          <p className="text-xs text-gray-500">単位: 万円</p>
        </div>
        <p className="text-xs text-gray-500">2026年上半期</p>
      </div>

      <div className="flex items-end justify-between gap-4 border-b border-l border-gray-200 px-4 pb-4">
        {monthlySales.map((item) => (
          <div key={item.month} className="flex flex-1 flex-col items-center gap-3">
            <p className="text-xs font-medium text-gray-600">{item.amount}</p>
            <div className="flex h-52 w-full items-end justify-center">
              <div
                className="w-full max-w-12 rounded-t-lg bg-blue-600"
                style={{ height: `${(item.amount / maxAmount) * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-500">{item.month}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export { BarGraph };
export { BarGraph as Example };
