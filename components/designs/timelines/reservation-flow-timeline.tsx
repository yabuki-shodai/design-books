"use client";

/**
 * 予約フロータイムライン
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const reservationSteps = [
  { title: "日時選択", description: "空き枠を選択します。", state: "done" },
  { title: "お客様情報入力", description: "名前と連絡先を入力します。", state: "done" },
  { title: "予約確認", description: "内容を確認して確定します。", state: "current" },
  { title: "予約完了", description: "確認メールが送信されます。", state: "upcoming" },
] as const;

const getStateClassName = (state: string) => {
  if (state === "done") return "bg-green-500";
  if (state === "current") return "bg-blue-500";
  return "bg-gray-300";
};

const ReservationFlowTimeline = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="space-y-5">
        {reservationSteps.map((step, index) => {
          const isLast = index === reservationSteps.length - 1;
          return (
            <div key={step.title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`h-8 w-8 rounded-full ${getStateClassName(step.state)} text-center text-xs leading-8 font-semibold text-white`}
                >
                  {index + 1}
                </div>
                {isLast ? null : <div className="mt-2 h-full w-px bg-gray-200" />}
              </div>
              <div className="pb-2">
                <p className="text-sm font-medium text-gray-900">{step.title}</p>
                <p className="mt-1 text-sm leading-6 text-gray-500">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { ReservationFlowTimeline };
export { ReservationFlowTimeline as Example };
