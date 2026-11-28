export const ShapeButton = () => {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        className="inline-flex h-8 items-center justify-center rounded-md border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
      >
        小
      </button>
      <button
        type="button"
        className="inline-flex h-10 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 px-4 text-sm font-medium text-amber-700 transition hover:bg-amber-100"
      >
        通常
      </button>
      <button
        type="button"
        className="inline-flex h-10 min-w-32 items-center justify-center rounded-xl border border-gray-900 bg-gray-900 px-5 text-sm font-medium text-white transition hover:bg-black"
      >
        ワイド
      </button>
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-700 transition hover:bg-gray-50"
      >
        +
      </button>
    </div>
  );
};
