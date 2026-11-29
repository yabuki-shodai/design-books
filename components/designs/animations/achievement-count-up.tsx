"use client";

import { type ReactNode, type CSSProperties, useRef, useState, useEffect } from "react";
import { ShieldCheck } from "lucide-react";

/**
 * 導入実績カウントアップ
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type TextProps = {
  children?: ReactNode;
  className?: string;
  fontSize?: CSSProperties["fontSize"];
  fontWeight?: CSSProperties["fontWeight"];
  color?: string;
  decorationColor?: string;
  align?: CSSProperties["textAlign"];
  style?: CSSProperties;
};

type CountUpTextProps = Omit<TextProps, "children"> & {
  start?: number;
  end: number;
  duration?: number;
  delay?: number;
  playing?: boolean;
  repeat?: boolean;
  decimals?: number;
  suffix?: string;
};

// Inert gallery samples never create observers or visibility listeners.
function useTextPlayback(playing = true) {
  const ref = useRef<HTMLSpanElement>(null);
  const [activity, setActivity] = useState({ enabled: false, visible: false });
  useEffect(() => {
    const element = ref.current;
    if (!element || element.closest("[inert]")) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let started = false;
    const update = () => {
      started ||= visible;
      setActivity({
        enabled: started && !media.matches,
        visible: visible && document.visibilityState === "visible",
      });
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
    };
  }, []);
  return {
    ref,
    enabled: activity.enabled,
    running: playing && activity.enabled && activity.visible,
  };
}

function textStyle({ fontSize, fontWeight, color, align, style }: TextProps): CSSProperties {
  return {
    ...(fontSize !== undefined && { fontSize }),
    ...(fontWeight !== undefined && { fontWeight }),
    ...(color !== undefined && { color }),
    ...(align !== undefined && { textAlign: align }),
    ...style,
  };
}

function CountUpText({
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

function AchievementCountUp(props: CountUpTextProps) {
  return <CountUpText {...props} />;
}

function PreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 text-slate-900 ${wide ? "max-w-6xl px-6 py-14 sm:px-10" : "max-w-3xl p-6 sm:p-10"}`}
    >
      {children}
    </div>
  );
}

function TrustNote() {
  return (
    <p className="mb-6 flex items-center gap-2 text-xs text-slate-500">
      <ShieldCheck aria-hidden="true" size={15} />
      架空の企業・実績によるサンプル
    </p>
  );
}

function AchievementCountUpPreview() {
  return (
    <PreviewFrame wide>
      <TrustNote />
      <div className="grid gap-8 sm:grid-cols-3">
        {[
          { end: 1280, suffix: "社", label: "導入企業" },
          { end: 48000, suffix: "人", label: "利用者" },
          { end: 98, suffix: "%", label: "継続利用率" },
        ].map((item) => (
          <div key={item.label} className="border-t border-slate-200 pt-6">
            <AchievementCountUp end={item.end} suffix={item.suffix} />
            <p className="mt-4 text-sm text-slate-600">{item.label}</p>
          </div>
        ))}
      </div>
    </PreviewFrame>
  );
}

export { AchievementCountUp };
export { AchievementCountUpPreview as Example };
