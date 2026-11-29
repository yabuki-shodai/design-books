"use client";

/**
 * 配送状況タイムライン
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const deliverySteps = [
  { title: "注文受付", time: "2026/03/27 10:12", description: "ご注文を受け付けました。" },
  { title: "発送準備中", time: "2026/03/27 15:40", description: "倉庫で梱包作業を進めています。" },
  { title: "発送完了", time: "2026/03/28 09:18", description: "配送会社へ荷物を引き渡しました。" },
  { title: "お届け予定", time: "2026/03/29", description: "本日中にお届け予定です。" },
] as const;

const DeliveryStatusTimeline = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="space-y-5">
        {deliverySteps.map((step, index) => {
          const isCurrent = index === 2;
          const isLast = index === deliverySteps.length - 1;
          return (
            <div key={step.title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`h-3 w-3 rounded-full ${index < 2 ? "bg-green-500" : isCurrent ? "bg-blue-500" : "bg-gray-300"}`}
                />
                {isLast ? null : <div className="mt-2 h-full w-px bg-gray-200" />}
              </div>
              <div className="pb-2">
                <p className="text-sm font-medium text-gray-900">{step.title}</p>
                <p className="mt-1 text-xs text-gray-500">{step.time}</p>
                <p className="mt-2 text-sm leading-6 text-gray-600">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { DeliveryStatusTimeline };
export { DeliveryStatusTimeline as Example };
