export const VerticalText = () => {
  return (
    <div className="flex min-h-48 items-center justify-center rounded-2xl bg-stone-50 px-6 py-4">
      <div className="flex items-start gap-6">
        <p
          className="text-2xl font-medium tracking-[0.18em] text-slate-900"
          style={{ writingMode: "vertical-rl" }}
        >
          季節限定の特集ページ
        </p>
        <p className="text-sm leading-7 text-slate-500" style={{ writingMode: "vertical-rl" }}>
          静かな雰囲気を出したい時に使いやすい表現です
        </p>
      </div>
    </div>
  );
};
