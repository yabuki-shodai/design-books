export const DocumentBanner = () => {
  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-slate-900">
            導入事例と料金表をまとめた資料をご用意しています
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            比較検討中の方向けに、導入企業の活用例、料金、サポート内容を 1 つの資料にまとめました。
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 transition hover:bg-slate-100"
        >
          資料請求
        </button>
      </div>
    </div>
  );
};
