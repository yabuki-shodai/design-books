"use client";

/**
 * 積み上げ棒グラフ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const monthlyReservationsByChannel = [
  { month: "4月", web: 82, line: 46, phone: 22 },
  { month: "5月", web: 95, line: 54, phone: 26 },
  { month: "6月", web: 108, line: 61, phone: 24 },
  { month: "7月", web: 118, line: 67, phone: 29 },
] as const;

const channelColors = {
  web: "#2563eb",
  line: "#16a34a",
  phone: "#f59e0b",
} as const;

const StackedBarGraph = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-900">予約経路の内訳</p>
          <p className="text-xs text-gray-500">月別の予約件数を受付経路ごとに集計</p>
        </div>

        <div className="flex flex-wrap gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
            サイト
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
            LINE
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            電話
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {monthlyReservationsByChannel.map((item) => {
          const total = item.web + item.line + item.phone;
          return (
            <div key={item.month} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <p className="font-medium text-gray-700">{item.month}</p>
                <p className="text-gray-500">合計 {total} 件</p>
              </div>

              <div className="flex h-6 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full"
                  style={{
                    width: `${(item.web / total) * 100}%`,
                    backgroundColor: channelColors.web,
                  }}
                />
                <div
                  className="h-full"
                  style={{
                    width: `${(item.line / total) * 100}%`,
                    backgroundColor: channelColors.line,
                  }}
                />
                <div
                  className="h-full"
                  style={{
                    width: `${(item.phone / total) * 100}%`,
                    backgroundColor: channelColors.phone,
                  }}
                />
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                <span>サイト {item.web}件</span>
                <span>LINE {item.line}件</span>
                <span>電話 {item.phone}件</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { StackedBarGraph };
export { StackedBarGraph as Example };
