"use client";
import { useRef, useState, type CSSProperties } from "react";
import { PartyPopper } from "lucide-react";
import { MotionBoundary } from "./motion-boundary";
import { useDismissTimer } from "./use-dismiss-timer";
export function ConfettiFeedback({
  message = "設定が完了しました。",
  label = "完了する",
  className = "",
}: { message?: string; label?: string; className?: string } = {}) {
  const [burst, setBurst] = useState(false);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useDismissTimer(ref, burst, 1600, () => setBurst(false));
  return (
    <div
      ref={ref}
      className={`relative w-full overflow-hidden rounded-xl border border-neutral-200 p-10 text-center ${className}`}
    >
      <MotionBoundary enabled={burst}>
        {burst && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
          >
            {Array.from({ length: 20 }, (_, i) => (
              <span
                key={i}
                data-feedback-animate
                className="absolute top-0 h-2 w-1.5"
                style={
                  {
                    left: `${10 + ((i * 17) % 80)}%`,
                    backgroundColor: ["#059669", "#2563eb", "#d97706", "#7c3aed"][i % 4],
                    animation: `feedback-confetti 1.5s ${(i % 4) * 30}ms both`,
                    "--feedback-drift": `${(i % 2 ? 1 : -1) * (20 + i * 3)}px`,
                    "--feedback-spin": `${i * 65}deg`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        )}
        <PartyPopper aria-hidden="true" className="mx-auto mb-4 size-8 text-emerald-700" />
        <p role="status" className="mb-5 text-sm">
          {done ? message : "すべての手順を確認しました。"}
        </p>
        <button
          type="button"
          disabled={burst}
          onClick={() => {
            setDone(true);
            setBurst(true);
          }}
          className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm text-white disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          {done ? "もう一度表示" : label}
        </button>
      </MotionBoundary>
    </div>
  );
}
