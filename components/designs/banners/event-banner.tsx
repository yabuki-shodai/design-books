export const EventBanner = () => {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
              オンライン開催
            </span>
            <span>2026.07.18 19:00 - 20:00</span>
          </div>
          <h2 className="text-xl font-semibold text-slate-900">
            管理画面改善の進め方を紹介するオンラインセミナーを開催します
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            PM、デザイナー、エンジニアの3職種で進める改善プロセスを、実際の事例とあわせて紹介します。
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-slate-900 px-4 text-sm font-medium text-white transition hover:bg-black"
        >
          参加申込み
        </button>
      </div>
    </div>
  );
};
