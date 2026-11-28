"use client";
import { useState } from "react";
import { Motion, type MotionProps, type MotionEffect } from "./motion";
export function ContinuousMotion({
  children,
  effect,
  ...props
}: MotionProps & { effect: MotionEffect }) {
  const [paused, setPaused] = useState(false);
  return (
    <div data-stopped={paused || props.disabled}>
      <Motion {...props} effect={effect} repeat disabled={props.disabled || paused}>
        {children}
      </Motion>
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
        className="mt-5 rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 focus-visible:outline-2 focus-visible:outline-teal-700"
      >
        {paused ? "動きを再開" : "動きを停止"}
      </button>
    </div>
  );
}
