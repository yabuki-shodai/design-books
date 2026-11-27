export const NoticeBanner = () => {
  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col gap-3">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-slate-900">
            6月12日 2:00 からメンテナンスを実施します
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            メンテナンス中は管理画面へのログインと一部の API が一時的に利用できなくなります。
          </p>
        </div>
      </div>
    </div>
  );
};
