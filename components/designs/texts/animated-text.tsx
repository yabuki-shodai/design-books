"use client";

import { type ReactNode, type CSSProperties, useRef, useState, useEffect } from "react";
import "./animated-text.css";

/**
 * animated-text.tsx
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: animated-text.css を同じ階層に配置。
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

export { AnimatedText };
export type { AnimatedTextProps };
