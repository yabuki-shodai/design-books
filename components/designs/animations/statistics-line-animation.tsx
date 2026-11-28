import { SvgLineDrawing } from "./svg-line-drawing";
export function StatisticsLineAnimation({
  values,
  labels,
  duration = 1800,
  disabled = false,
}: {
  values: number[];
  labels: string[];
  duration?: number;
  disabled?: boolean;
}) {
  const max = Math.max(1, ...values);
  const path = values
    .map(
      (v, i) =>
        `${i ? "L" : "M"}${20 + (i * 360) / Math.max(1, values.length - 1)} ${140 - (v / max) * 120}`,
    )
    .join(" ");
  return (
    <figure>
      <SvgLineDrawing paths={[path]} label="実績の推移" duration={duration} disabled={disabled} />
      <figcaption className="mt-3 flex justify-between gap-3 text-xs text-slate-500">
        {labels.map((l, i) => (
          <span key={l}>
            {l}
            <span className="block pt-1 text-slate-700">{values[i]?.toLocaleString("ja-JP")}</span>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
