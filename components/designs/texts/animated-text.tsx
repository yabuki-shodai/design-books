"use client";
import type { CSSProperties } from "react";
import { textStyle, type TextProps } from "./text-props";
import { useTextPlayback } from "./use-text-playback";
import "./text-animation.css";

export type AnimatedTextProps = Omit<TextProps, "children"> & {
  text: string;
  duration?: number;
  delay?: number;
  repeat?: boolean;
  playing?: boolean;
  colors?: [string, string, ...string[]];
};
export function AnimatedText({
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
