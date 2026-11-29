"use client";

import { type ReactNode, type CSSProperties, useRef, useState, useEffect } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import "./animated-gradient-text.css";

/**
 * 動くグラデーション文字
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: animated-gradient-text.css を同じ階層に配置。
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

type AnimatedTextProps = Omit<TextProps, "children"> & {
  text: string;
  duration?: number;
  delay?: number;
  repeat?: boolean;
  playing?: boolean;
  colors?: [string, string, ...string[]];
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

function AnimatedText({
  text,
  variant,
  duration = 1600,
  delay = 0,
  repeat = false,
  playing = true,
  className = "",
  colors = ["#1d4ed8", "#7e22ce", "#be185d"],
  ...props
}: AnimatedTextProps & {
  variant: "fade" | "slide" | "wave" | "typing" | "gradient" | "blur" | "glitch" | "marquee";
}) {
  const { ref, enabled, running } = useTextPlayback(playing);
  // Bound the number of character nodes. Longer copy remains a readable static string.
  const split = (variant === "wave" || variant === "typing") && text.length <= 320;
  const segments = split
    ? Array.from(
        new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text),
        ({ segment }) => segment,
      )
    : [];
  const bounded = segments.length <= 160;
  return (
    <span
      ref={ref}
      data-enabled={enabled && (!split || bounded)}
      className={`typography-motion-root typography-motion-${variant} text-3xl font-semibold tracking-tight ${className}`}
      style={
        {
          "--duration": `${Math.max(300, duration)}ms`,
          "--delay": `${Math.max(0, delay)}ms`,
          "--iterations": repeat ? "infinite" : 1,
          "--play-state": running ? "running" : "paused",
          "--gradient": colors.join(", "),
          ...textStyle(props),
        } as CSSProperties
      }
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="typography-motion-visual">
        {split && bounded
          ? segments.map((segment, index) => (
              <span
                key={index}
                className="typography-motion-glyph"
                style={
                  {
                    "--index": index,
                    "--reveal": `linear(0, 0 ${((index + 1) / segments.length) * 75}%, 1 ${((index + 1) / segments.length) * 75}%, 1)`,
                  } as CSSProperties
                }
              >
                {segment}
              </span>
            ))
          : text}
      </span>
    </span>
  );
}

function AnimatedGradientText(props: AnimatedTextProps) {
  return <AnimatedText duration={5000} repeat={true} {...props} variant="gradient" />;
}

function TypingText(props: AnimatedTextProps) {
  return <AnimatedText duration={2400} repeat={false} {...props} variant="typing" />;
}

function FadeInText(props: AnimatedTextProps) {
  return <AnimatedText duration={1400} repeat={false} {...props} variant="fade" />;
}

function SlideInText(props: AnimatedTextProps) {
  return <AnimatedText duration={1200} repeat={false} {...props} variant="slide" />;
}

function WaveText(props: AnimatedTextProps) {
  return <AnimatedText duration={2000} repeat={true} {...props} variant="wave" />;
}

function BlurRevealText(props: AnimatedTextProps) {
  return <AnimatedText duration={1800} repeat={false} {...props} variant="blur" />;
}

function GlitchText(props: AnimatedTextProps) {
  return <AnimatedText duration={4000} repeat={true} {...props} variant="glitch" />;
}

function MarqueeText(props: AnimatedTextProps) {
  return <AnimatedText duration={14000} repeat={true} {...props} variant="marquee" />;
}

const components = {
  typing: TypingText,
  fade: FadeInText,
  slide: SlideInText,
  wave: WaveText,
  gradient: AnimatedGradientText,
  blur: BlurRevealText,
  glitch: GlitchText,
  marquee: MarqueeText,
};

function TextPreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 ${wide ? "max-w-5xl px-6 py-12 sm:px-10" : "max-w-2xl p-4 sm:p-6"}`}
    >
      <div className="min-w-0 text-slate-900">{children}</div>
    </div>
  );
}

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

function AnimationPreview({ kind }: { kind: keyof typeof components | "count" }) {
  const [playing, setPlaying] = useState(true);
  const [revision, setRevision] = useState(0);
  const [repeat, setRepeat] = useState(["wave", "gradient", "glitch", "marquee"].includes(kind));
  const Component = kind === "count" ? null : components[kind];
  const button =
    "inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";
  return (
    <TextPreviewFrame>
      <div className="flex min-h-40 min-w-0 items-center justify-center overflow-hidden py-8">
        {Component ? (
          <Component
            key={revision}
            playing={playing}
            repeat={repeat}
            text={
              kind === "typing"
                ? "こんにちは、世界 🌿"
                : kind === "glitch"
                  ? "DIGITAL SIGNAL"
                  : kind === "marquee"
                    ? "ことばがつなぐ、次のアイデア。 Words bring ideas together."
                    : "ことばで、伝わる。"
            }
          />
        ) : (
          <CountUpText
            key={revision}
            start={0}
            end={12840}
            suffix="+"
            playing={playing}
            repeat={repeat}
          />
        )}
      </div>
      <div
        className={`typography-preview-controls mt-6 flex flex-wrap items-center justify-center gap-3`}
      >
        <button type="button" className={button} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause aria-hidden="true" size={16} /> : <Play aria-hidden="true" size={16} />}
          {playing ? "一時停止" : "再生"}
        </button>
        <button
          type="button"
          className={button}
          onClick={() => {
            setRevision(revision + 1);
            setPlaying(true);
          }}
        >
          <RotateCcw aria-hidden="true" size={16} />
          再実行
        </button>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={repeat}
            onChange={(event) => {
              setRepeat(event.target.checked);
              setRevision(revision + 1);
            }}
            className="size-4 accent-teal-700"
          />
          繰り返す
        </label>
      </div>
    </TextPreviewFrame>
  );
}

function AnimatedGradientTextPreview() {
  return <AnimationPreview kind="gradient" />;
}

export { AnimatedGradientText };
export { AnimatedGradientTextPreview as Example };
