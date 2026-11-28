"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useFeedbackActivity } from "./use-feedback-activity";

export function MotionBoundary({
  children,
  enabled = true,
  className = "w-full",
}: {
  children: ReactNode;
  enabled?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const activity = useFeedbackActivity(ref, enabled);
  return (
    <div
      ref={ref}
      className={className}
      style={
        {
          "--feedback-play-state": activity.visible && !activity.reduced ? "running" : "paused",
        } as CSSProperties
      }
    >
      <style>{`[data-feedback-animate]{animation-play-state:var(--feedback-play-state,paused)!important}[inert] [data-feedback-animate]{animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){[data-feedback-animate]{animation:none!important;transition:none!important}}@keyframes feedback-linear{from{transform:translateX(-110%)}to{transform:translateX(350%)}}@keyframes feedback-dot{0%,70%,100%{transform:translateY(0);opacity:.4}35%{transform:translateY(-.35rem);opacity:1}}@keyframes feedback-confetti{from{transform:translate(0,-1rem) rotate(0);opacity:1}to{transform:translate(var(--feedback-drift),14rem) rotate(var(--feedback-spin));opacity:0}}`}</style>
      {children}
    </div>
  );
}
