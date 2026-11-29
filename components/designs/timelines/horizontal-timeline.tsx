"use client";

/**
 * 横型タイムライン
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const steps = [
  { title: "受付", time: "03/24" },
  { title: "確認", time: "03/25" },
  { title: "承認", time: "03/27" },
  { title: "完了", time: "03/29" },
] as const;

const HorizontalTimeline = () => {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex min-w-[36rem] items-start justify-between gap-4">
        {steps.map((step, index) => {
          const isCurrent = index === 2;
          const isDone = index < 2;
          const isLast = index === steps.length - 1;
          return (
            <div key={step.title} className="flex flex-1 items-start">
              <div className="flex flex-1 items-center">
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`h-9 w-9 rounded-full text-xs leading-9 font-semibold text-white ${isDone ? "bg-green-500" : isCurrent ? "bg-blue-500" : "bg-gray-300"}`}
                  >
                    {index + 1}
                  </div>
                  <p className="mt-3 text-sm font-medium text-gray-900">{step.title}</p>
                  <p className="mt-1 text-xs text-gray-500">{step.time}</p>
                </div>

                {isLast ? null : <div className="mx-4 h-px flex-1 bg-gray-200" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { HorizontalTimeline };
export { HorizontalTimeline as Example };
