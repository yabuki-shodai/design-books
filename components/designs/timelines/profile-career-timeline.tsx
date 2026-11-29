"use client";

/**
 * 職歴タイムライン
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const careers = [
  {
    period: "2021 - 2022",
    title: "サポート担当",
    company: "株式会社みどり予約",
    description: "問い合わせ対応とヘルプ記事の更新を担当。",
  },
  {
    period: "2022 - 2024",
    title: "運営担当",
    company: "株式会社みどり予約",
    description: "予約導線の改善や運用フローの整備を担当。",
  },
  {
    period: "2024 - 現在",
    title: "プロダクトマネージャー",
    company: "株式会社みどり予約",
    description: "予約機能と会員機能の企画を担当。",
  },
] as const;

const ProfileCareerTimeline = () => {
  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="space-y-6">
        {careers.map((career, index) => {
          const isLast = index === careers.length - 1;
          return (
            <div key={career.period} className="grid gap-3 md:grid-cols-[9rem_1fr]">
              <div className="text-sm font-medium text-gray-500">{career.period}</div>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="h-3 w-3 rounded-full bg-gray-400" />
                  {isLast ? null : <div className="mt-2 h-full w-px bg-gray-200" />}
                </div>
                <div className="pb-2">
                  <p className="text-sm font-medium text-gray-900">{career.title}</p>
                  <p className="mt-1 text-sm text-gray-500">{career.company}</p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{career.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { ProfileCareerTimeline };
export { ProfileCareerTimeline as Example };
