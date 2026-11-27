export const CampaignBanner = () => {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold leading-tight text-emerald-950">
            法人向けプランの初期費用を無料でご案内しています
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-emerald-900/80">
            今月中にお問い合わせいただいた企業さまを対象に、導入時の初期設定費用を無償で対応します。
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border border-emerald-300 bg-white px-4 text-sm font-medium text-emerald-900 transition hover:bg-emerald-100"
        >
          お問い合わせ
        </button>
      </div>
    </div>
  );
};
