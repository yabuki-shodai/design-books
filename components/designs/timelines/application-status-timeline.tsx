"use client";

/**
 * 申請状況タイムライン
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const applicationSteps = [
  { title: "申請受付", date: "2026/03/24", status: "done" },
  { title: "書類確認", date: "2026/03/25", status: "done" },
  { title: "承認手続き", date: "2026/03/27", status: "current" },
  { title: "利用開始", date: "未定", status: "upcoming" },
] as const;

const getDotClassName = (status: string) => {
  if (status === "done") return "bg-green-500";
  if (status === "current") return "bg-blue-500";
  return "bg-gray-300";
};

const ApplicationStatusTimeline = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="space-y-4">
        {applicationSteps.map((step, index) => {
          const isLast = index === applicationSteps.length - 1;
          return (
            <div key={step.title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`h-3 w-3 rounded-full ${getDotClassName(step.status)}`} />
                {isLast ? null : <div className="mt-2 h-full w-px bg-gray-200" />}
              </div>
              <div className="flex-1 rounded-lg bg-gray-50 px-4 py-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-medium text-gray-900">{step.title}</p>
                  <span className="text-xs text-gray-500">{step.date}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { ApplicationStatusTimeline };
export { ApplicationStatusTimeline as Example };
