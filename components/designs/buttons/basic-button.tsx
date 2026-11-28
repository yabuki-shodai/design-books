const buttonBaseClassName =
  "inline-flex h-10 items-center justify-center rounded-full border px-4 text-sm font-medium transition";

export const BasicButton = () => {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        className={`${buttonBaseClassName} border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700`}
      >
        保存する
      </button>
      <button
        type="button"
        className={`${buttonBaseClassName} border-gray-200 bg-white text-gray-700 hover:bg-gray-50`}
      >
        下書き保存
      </button>
      <button
        type="button"
        className={`${buttonBaseClassName} border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100`}
      >
        削除する
      </button>
    </div>
  );
};
