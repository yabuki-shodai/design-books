export const PricingCard = () => {
  return (
    <article className="w-full rounded-xl border border-gray-200 bg-white p-5">
      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-gray-900">スタンダードプラン</p>
          <p className="mt-2 text-2xl font-semibold text-gray-900">
            ¥4,980
            <span className="ml-1 text-sm font-normal text-gray-500">/ 月</span>
          </p>
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <p>・予約受付数 無制限</p>
          <p>・メール通知</p>
          <p>・CSV ダウンロード</p>
        </div>

        <button
          type="button"
          className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-700"
        >
          このプランを選ぶ
        </button>
      </div>
    </article>
  );
};
