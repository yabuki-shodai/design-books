import { Motion } from "./motion";
export function StatisticsCircleAnimation({
  value,
  label,
  duration = 1500,
  disabled = false,
}: {
  value: number;
  label: string;
  duration?: number;
  disabled?: boolean;
}) {
  const amount = Math.max(0, Math.min(100, value));
  return (
    <div className="relative mx-auto w-56">
      <Motion group effect="draw" duration={duration} disabled={disabled}>
        <svg viewBox="0 0 120 120" aria-hidden="true" className="-rotate-90">
          <circle cx="60" cy="60" r="50" fill="none" stroke="#e2e8f0" strokeWidth="7" />
          <circle
            data-motion-item
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="#0f766e"
            strokeWidth="7"
            pathLength="1"
            strokeDasharray={`${amount / 100} 1`}
            strokeLinecap="round"
          />
        </svg>
      </Motion>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-4xl font-semibold tabular-nums">
          {amount}
          <span className="text-lg">%</span>
        </p>
        <p className="mt-2 text-sm text-slate-600">{label}</p>
      </div>
    </div>
  );
}
