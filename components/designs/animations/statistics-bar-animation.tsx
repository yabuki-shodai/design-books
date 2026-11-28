import { Motion } from "./motion";
export function StatisticsBarAnimation({
  items,
  duration = 1000,
  disabled = false,
}: {
  items: { label: string; value: number }[];
  duration?: number;
  disabled?: boolean;
}) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <Motion group effect="line" duration={duration} disabled={disabled} className="space-y-5">
      {items.map((item) => (
        <div key={item.label}>
          <div className="mb-2 flex justify-between gap-4 text-sm">
            <span>{item.label}</span>
            <span className="tabular-nums">{item.value.toLocaleString("ja-JP")}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              data-motion-item
              className="h-full origin-left rounded-full bg-teal-700"
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </Motion>
  );
}
