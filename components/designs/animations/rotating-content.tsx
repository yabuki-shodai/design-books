"use client";
import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCarouselPlayback } from "../carousels/use-carousel-playback";
import { Motion } from "./motion";
export function RotatingContent({
  items,
  interval = 5000,
  className = "",
  image = false,
  iconControls = false,
}: {
  items: ReactNode[];
  interval?: number;
  className?: string;
  image?: boolean;
  iconControls?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { playing, paused, toggle, setPaused } = useCarouselPlayback(ref, {
    enabled: items.length > 1,
    interval,
    resetKey: index,
    advance: () => setIndex((i) => (i + 1) % items.length),
  });
  return (
    <div ref={ref} className={className}>
      <noscript>
        {items.map((item, i) => (
          <div key={i} className="mb-6">
            {item}
          </div>
        ))}
      </noscript>
      <div className="grid" aria-live="off">
        {items.map((item, i) => (
          <div
            key={i}
            aria-hidden={i !== index}
            className="col-start-1 row-start-1 min-w-0 transition-opacity duration-1000 motion-reduce:transition-none"
            style={{ opacity: i === index ? 1 : 0, pointerEvents: i === index ? "auto" : "none" }}
          >
            {i === index && !image ? (
              <Motion key={`${index}-${i}`} effect="fade" duration={image ? 1000 : 500}>
                {item}
              </Motion>
            ) : (
              item
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          aria-label="前の内容"
          title="前の内容"
          onClick={() => {
            setIndex((i) => (i - 1 + items.length) % items.length);
            setPaused(true);
          }}
          className="rounded border border-slate-300 px-3 py-2 text-xs focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          {iconControls ? <ChevronLeft aria-hidden="true" className="size-4" /> : "前へ"}
        </button>
        <span className="text-xs tabular-nums text-slate-500">
          {index + 1} / {items.length}
        </span>
        <button
          type="button"
          aria-label="次の内容"
          title="次の内容"
          onClick={() => {
            setIndex((i) => (i + 1) % items.length);
            setPaused(true);
          }}
          className="rounded border border-slate-300 px-3 py-2 text-xs focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          {iconControls ? <ChevronRight aria-hidden="true" className="size-4" /> : "次へ"}
        </button>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={paused}
          aria-label={paused ? "自動切り替えを再開" : "自動切り替えを停止"}
          title={paused ? "自動切り替えを再開" : "自動切り替えを停止"}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          {iconControls ? (
            paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />
          ) : (
            paused ? "自動切り替えを再開" : "自動切り替えを停止"
          )}
          <span className="sr-only">{playing ? "再生中" : "停止中"}</span>
        </button>
      </div>
    </div>
  );
}
