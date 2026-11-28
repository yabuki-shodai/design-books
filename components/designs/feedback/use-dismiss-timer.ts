"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useFeedbackActivity } from "./use-feedback-activity";

export function useDismissTimer(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  duration: number,
  dismiss: () => void,
  paused = false,
) {
  const activity = useFeedbackActivity(ref, open && duration > 0);
  const remaining = useRef(duration);
  const callback = useRef(dismiss);
  useEffect(() => {
    callback.current = dismiss;
  }, [dismiss]);
  useEffect(() => {
    remaining.current = Math.max(0, duration);
  }, [open, duration]);
  useEffect(() => {
    if (!open || duration <= 0 || paused || !activity.visible) return;
    const start = performance.now();
    const timer = window.setTimeout(() => callback.current(), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - start));
    };
  }, [open, duration, paused, activity.visible]);
}
