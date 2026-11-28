export const AppDownloadBanner = () => {
  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-slate-900">
            外出先でも確認しやすいように、アプリ版をご用意しています
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            申請状況の確認、通知の受け取り、担当者とのやり取りをスマートフォンから行えます。
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 transition hover:bg-slate-100"
        >
          アプリを見る
        </button>
      </div>
    </div>
  );
};
