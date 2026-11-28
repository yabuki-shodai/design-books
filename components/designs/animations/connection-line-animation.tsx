import { SvgLineDrawing } from "./svg-line-drawing";
export function ConnectionLineAnimation({
  labels,
  disabled = false,
}: {
  labels: string[];
  disabled?: boolean;
}) {
  return (
    <div>
      <div className="grid grid-cols-3 gap-3 text-center">
        {labels.map((l) => (
          <div
            key={l}
            className="rounded-lg border border-slate-200 bg-white px-2 py-5 text-sm font-medium"
          >
            {l}
          </div>
        ))}
      </div>
      <SvgLineDrawing
        paths={["M65 0V60H200V120", "M335 0V60H200", "M200 0V120"]}
        label="各機能がひとつの基盤につながる"
        disabled={disabled}
      />
      <p className="text-center text-sm font-medium text-teal-800">共通データ基盤</p>
    </div>
  );
}
