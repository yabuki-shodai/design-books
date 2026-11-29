"use client";

/**
 * 折れ線グラフ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const chartWidth = 360;

const activeUsers = [
  { day: "月", users: 420 },
  { day: "火", users: 455 },
  { day: "水", users: 438 },
  { day: "木", users: 482 },
  { day: "金", users: 510 },
  { day: "土", users: 564 },
  { day: "日", users: 498 },
] as const;

const chartPaddingX = 20;

const chartHeight = 180;

const minUsers = Math.min(...activeUsers.map((item) => item.users));

const maxUsers = Math.max(...activeUsers.map((item) => item.users));

const rangeUsers = maxUsers - minUsers || 1;

const points = activeUsers
  .map((item, index) => {
    const x = chartPaddingX + (index / (activeUsers.length - 1)) * (chartWidth - chartPaddingX * 2);
    const y = chartHeight - ((item.users - minUsers) / rangeUsers) * (chartHeight - 20) - 10;
    return `${x},${y}`;
  })
  .join(" ");

const LineGraph = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-5">
        <p className="text-sm font-medium text-gray-900">直近7日のアクティブユーザー数</p>
        <p className="text-xs text-gray-500">予約サービスのログインユーザー推移</p>
      </div>

      <div className="w-full">
        <svg viewBox={`0 0 ${chartWidth} 220`} className="block h-auto w-full">
          {[0, 1, 2, 3].map((line) => {
            const y = 20 + line * 45;
            return (
              <line
                key={line}
                x1="0"
                y1={y}
                x2={chartWidth}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth="1"
              />
            );
          })}

          <polyline
            fill="none"
            stroke="#16a34a"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={points}
          />

          {activeUsers.map((item, index) => {
            const x =
              chartPaddingX + (index / (activeUsers.length - 1)) * (chartWidth - chartPaddingX * 2);
            const y =
              chartHeight - ((item.users - minUsers) / rangeUsers) * (chartHeight - 20) - 10;
            return (
              <g key={item.day}>
                <circle cx={x} cy={y} r="4" fill="#16a34a" />
                <text x={x} y="212" textAnchor="middle" className="fill-gray-500 text-[11px]">
                  {item.day}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export { LineGraph };
export { LineGraph as Example };
