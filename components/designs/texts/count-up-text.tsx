"use client";
import { useEffect, useRef, useState } from "react";
import { textStyle, type TextProps } from "./text-props";
import { useTextPlayback } from "./use-text-playback";

export type CountUpTextProps = Omit<TextProps, "children"> & {
  start?: number;
  end: number;
  duration?: number;
  delay?: number;
  playing?: boolean;
  repeat?: boolean;
  decimals?: number;
  suffix?: string;
};
export function CountUpText({
  start = 0,
  end,
  duration = 1800,
  delay = 0,
  playing = true,
  repeat = false,
  decimals = 0,
  suffix = "",
  className = "",
  ...props
}: CountUpTextProps) {
  const { ref, enabled, running } = useTextPlayback(playing);
  const [value, setValue] = useState(start);
  const elapsed = useRef(0);
  const total = Math.max(1, duration);
  const wait = Math.max(0, delay);
  useEffect(() => {
    elapsed.current = 0;
  }, [start, end, total, wait, repeat]);
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let previous: number | undefined;
    const tick = (now: number) => {
      if (previous !== undefined) elapsed.current += now - previous;
      previous = now;
      const progress = Math.min(1, Math.max(0, (elapsed.current - wait) / total));
      setValue(progress === 1 ? end : start + (end - start) * (1 - (1 - progress) ** 3));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else if (repeat) {
        // Hold the exact final value before another cycle.
        if (elapsed.current >= wait + total + 1000) elapsed.current = 0;
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, start, end, total, wait, repeat]);
  const format = (n: number) =>
    n.toLocaleString("ja-JP", {
      minimumFractionDigits: Math.max(0, Math.min(10, decimals)),
      maximumFractionDigits: Math.max(0, Math.min(10, decimals)),
    });
  return (
    <span
      ref={ref}
      className={`inline-grid text-5xl font-bold tabular-nums text-slate-900 ${className}`}
      style={textStyle(props)}
    >
      <span className="sr-only">
        {format(end)}
        {suffix}
      </span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {format(start)}
        {suffix}
      </span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {format(end)}
        {suffix}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {format(enabled ? value : end)}
        {suffix}
      </span>
    </span>
  );
}
