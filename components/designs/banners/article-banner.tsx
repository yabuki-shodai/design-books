export const ArticleBanner = () => {
  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="text-sm text-slate-500">導入事例</p>
          <h2 className="text-xl font-semibold text-slate-900">
            問い合わせ対応を月 40 時間削減した運用事例を公開しました
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            サポートチームの体制見直しから、自動化の進め方までを担当者インタビュー付きで紹介しています。
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-slate-900 px-4 text-sm font-medium text-white transition hover:bg-black"
        >
          記事を読む
        </button>
      </div>
    </div>
  );
};
