import { CompanyCopy, Photo, ProductScreen, ServiceContent, PartnerLogos } from "../content";
export function AnimationThumbnail({ kind, variant }: { kind: string; variant: string }) {
  const compact = <CompanyCopy compact />;
  return (
    <div className="max-h-44 overflow-hidden text-slate-900" data-animation-thumbnail={variant}>
      {kind === "hero" || kind === "brand" ? (
        <div className="grid grid-cols-2 items-center gap-4 rounded-lg bg-stone-50 p-4">
          <div className="[&_h2]:text-lg [&_p]:text-[9px] [&_p]:leading-4 [&_.space-y-5]:space-y-2">
            {compact}
          </div>
          <div className="aspect-square overflow-hidden rounded-md">
            <Photo />
          </div>
        </div>
      ) : kind === "image" ? (
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
          <Photo />
          <span className="absolute bottom-3 left-3 rounded bg-white/90 px-2 py-1 text-[10px]">
            私たちのワークスペース
          </span>
        </div>
      ) : kind === "product" ? (
        <div className="[&_h3]:text-xs">
          <ProductScreen compact />
        </div>
      ) : kind === "scroll" ? (
        <div className="space-y-2">
          <p className="text-[10px] font-semibold tracking-widest text-teal-800">OUR APPROACH</p>
          <div className="grid grid-cols-3 gap-2">
            {["知る", "つなぐ", "育てる"].map((x, i) => (
              <div key={x} className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="mb-4 text-[10px] text-teal-700">0{i + 1}</p>
                <p className="text-xs font-semibold">{x}</p>
                <div className="mt-4 h-1 rounded bg-teal-100" />
              </div>
            ))}
          </div>
        </div>
      ) : kind === "achievement" ? (
        <div className="space-y-5 rounded-lg bg-white p-4">
          <p className="text-[9px] text-slate-500">架空の企業・実績によるサンプル</p>
          {variant.includes("logo") ? (
            <div className="[&>div]:gap-4 [&>div]:text-sm">
              <PartnerLogos />
            </div>
          ) : (
            <div className="flex items-end justify-between">
              <div>
                <p className="text-4xl font-semibold tabular-nums text-teal-800">
                  1,280<span className="text-sm">社</span>
                </p>
                <p className="mt-2 text-xs text-slate-500">導入実績</p>
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 100 60"
                className="w-24"
                fill="none"
                stroke="#0f766e"
                strokeWidth="2"
              >
                <path d="M0 55L25 40L50 45L75 20L100 5" />
              </svg>
            </div>
          )}
        </div>
      ) : kind === "navigation" ? (
        <div className="rounded-lg border border-slate-200 bg-white">
          <div className="flex justify-between border-b border-slate-100 px-4 py-3 text-[10px]">
            <span className="font-semibold tracking-widest">SAMPLE STUDIO</span>
            <span>☰</span>
          </div>
          <div className="p-4 [&_h2]:text-xl [&_p]:hidden">{compact}</div>
        </div>
      ) : (
        <div className="rounded-lg border border-slate-200 bg-white p-4 [&_h3]:text-base [&_p]:text-xs [&_span]:text-xs [&_svg]:mb-3 [&_svg]:size-6">
          <ServiceContent />
        </div>
      )}
    </div>
  );
}
