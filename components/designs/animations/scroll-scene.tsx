"use client";
import { type ReactNode, type CSSProperties } from "react";
import { useScrollScene } from "./use-scroll-scene";
import "./animations.css";
export type ScrollSceneMode =
  | "sticky"
  | "horizontal"
  | "parallax"
  | "progress"
  | "scale"
  | "stack"
  | "story"
  | "image-switch"
  | "color"
  | "timeline"
  | "video"
  | "zoom"
  | "image-parallax";
export type ScrollSceneProps = {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  scrollLength?: number;
  src?: string;
  poster?: string;
  label?: string;
};
export function ScrollScene({
  mode,
  children,
  className = "",
  disabled = false,
  scrollLength = 240,
  src,
  poster,
  label = "スクロールで変化する映像",
}: ScrollSceneProps & { mode: ScrollSceneMode }) {
  const native = ["horizontal", "parallax", "scale", "zoom", "image-parallax"].includes(mode);
  const ref = useScrollScene({ disabled, native, src });
  return (
    <div
      ref={ref}
      data-mode={mode}
      className={`animation-scroll-scene ${className}`}
      style={{ "--scroll-length": `${Math.max(140, scrollLength)}svh` } as CSSProperties}
    >
      <div className="animation-scroll-stage">
        {mode === "progress" && (
          <div className="animation-progress-track" aria-hidden="true">
            <div className="animation-progress-fill" />
          </div>
        )}
        {mode === "video" ? (
          <div className="space-y-5">
            <video
              controls
              muted
              playsInline
              preload="none"
              poster={poster}
              aria-label={label}
              className="aspect-video w-full rounded-lg bg-slate-900"
            >
              <track
                kind="captions"
                src="/video/ambient-video-ja.vtt"
                srcLang="ja"
                label="日本語"
                default
              />
            </video>
            <p className="text-sm leading-7 text-slate-600">
              スクロール位置に合わせて映像が進みます。{children}
            </p>
            <a href={src} className="text-sm text-teal-800 underline">
              映像ファイルを開く
            </a>
          </div>
        ) : (
          <div className="animation-scroll-content">{children}</div>
        )}
      </div>
    </div>
  );
}
