"use client";

/**
 * ドーナツグラフ
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const radius = 54;

const inquiryChannels = [
  { label: "サイトフォーム", value: 46, color: "#2563eb" },
  { label: "LINE", value: 28, color: "#16a34a" },
  { label: "電話", value: 18, color: "#f59e0b" },
  { label: "紹介", value: 8, color: "#64748b" },
] as const;

const circumference = 2 * Math.PI * radius;

const DonutGraph = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-5">
        <p className="text-sm font-medium text-gray-900">問い合わせ経路</p>
        <p className="text-xs text-gray-500">今月の新規問い合わせ 124 件</p>
      </div>

      <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <svg viewBox="0 0 140 140" className="h-40 w-40 -rotate-90">
            <circle cx="70" cy="70" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="18" />
            {inquiryChannels.map((channel, index) => {
              const dash = (channel.value / 100) * circumference;
              const accumulated = inquiryChannels
                .slice(0, index)
                .reduce((total, item) => total + item.value, 0);
              const dashOffset = circumference - (accumulated / 100) * circumference;
              return (
                <circle
                  key={channel.label}
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={channel.color}
                  strokeWidth="18"
                  strokeDasharray={`${dash} ${circumference - dash}`}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="butt"
                />
              );
            })}
          </svg>

          <div className="absolute text-center">
            <p className="text-xs text-gray-500">最多</p>
            <p className="text-sm font-semibold text-gray-900">サイトフォーム</p>
          </div>
        </div>

        <div className="w-full max-w-xs space-y-3">
          {inquiryChannels.map((channel) => (
            <div
              key={channel.label}
              className="flex items-center justify-between gap-4 rounded-lg bg-gray-50 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: channel.color }} />
                <p className="text-sm text-gray-700">{channel.label}</p>
              </div>
              <p className="text-sm font-medium text-gray-900">{channel.value}%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export { DonutGraph };
export { DonutGraph as Example };
