"use client";
import { useEffect, useRef, useState } from "react";

// Inert gallery samples never create observers or visibility listeners.
export function useTextPlayback(playing = true) {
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
