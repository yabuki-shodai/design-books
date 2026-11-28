"use client";
import { useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { TypingText } from "../typing-text";
import { FadeInText } from "../fade-in-text";
import { SlideInText } from "../slide-in-text";
import { WaveText } from "../wave-text";
import { AnimatedGradientText } from "../animated-gradient-text";
import { BlurRevealText } from "../blur-reveal-text";
import { GlitchText } from "../glitch-text";
import { CountUpText } from "../count-up-text";
import { MarqueeText } from "../marquee-text";
import { TextPreviewFrame } from "./text-preview-frame";
import "./preview-controls.css";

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
export function AnimationPreview({ kind }: { kind: keyof typeof components | "count" }) {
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
