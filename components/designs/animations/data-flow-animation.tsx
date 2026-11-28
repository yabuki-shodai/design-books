"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Database, FileInput, Pause, Play } from "lucide-react";
import "./animations.css";

export function DataFlowAnimation({
  from,
  to,
  disabled = false,
}: {
  from: string;
  to: string;
  disabled?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const element = root.current;
    if (!element || disabled || element.closest("[inert]")) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      element.dataset.flowEnabled = String(!media.matches);
      element.style.setProperty(
        "--flow-visibility",
        visible && document.visibilityState === "visible" ? "running" : "paused",
      );
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      element.removeAttribute("data-flow-enabled");
      element.style.removeProperty("--flow-visibility");
    };
  }, [disabled]);
  return (
    <div
      ref={root}
      className="animation-data-flow"
      style={
        {
          "--flow-play-state": paused ? "paused" : "var(--flow-visibility, paused)",
        } as CSSProperties
      }
    >
      <div className="animation-data-flow-layout">
        <div className="animation-data-endpoint">
          <FileInput aria-hidden="true" size={24} />
          <span>{from}</span>
        </div>
        <div className="animation-data-route" aria-hidden="true">
          <svg
            viewBox="0 0 400 48"
            preserveAspectRatio="none"
            className="h-12 w-full overflow-visible"
          >
            <path
              d="M0 24H400"
              stroke="#cbd5e1"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            {[0, 1, 2].map((index) => (
              <circle
                key={index}
                cx="0"
                cy="24"
                r="2"
                fill="#0f766e"
                stroke="#0f766e"
                strokeWidth="4"
                vectorEffect="non-scaling-stroke"
                className="animation-data-packet"
                style={{ "--packet-index": index } as CSSProperties}
              />
            ))}
          </svg>
          <ArrowRight className="animation-data-route-arrow" size={15} />
        </div>
        <div className="animation-data-endpoint">
          <Database aria-hidden="true" size={24} />
          <span>{to}</span>
        </div>
      </div>
      <div className="mt-5 flex justify-center">
        <button
          type="button"
          disabled={disabled}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:opacity-50"
        >
          {paused ? <Play aria-hidden="true" size={14} /> : <Pause aria-hidden="true" size={14} />}
          {paused ? "データの流れを再開" : "データの流れを停止"}
        </button>
      </div>
    </div>
  );
}
