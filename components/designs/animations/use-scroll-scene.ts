"use client";

import { useRef, useEffect } from "react";

/**
 * use-scroll-scene.ts
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

function useScrollScene({
  disabled = false,
  native = false,
  src,
}: {
  disabled?: boolean;
  native?: boolean;
  src?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || disabled || root.closest("[inert]")) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const nativeTimeline = native && CSS.supports("animation-timeline", "view()");
    const panels = [...root.querySelectorAll<HTMLElement>("[data-scroll-panel]")];
    const video = root.querySelector("video");
    let frame = 0,
      visible = false,
      lastSeek = 0,
      listening = false;
    const reset = () => {
      root.removeAttribute("data-enhanced");
      root.style.removeProperty("--p");
      panels.forEach((p) => {
        p.hidden = false;
      });
    };
    const measure = () => {
      frame = 0;
      if (!visible || document.visibilityState !== "visible" || media.matches) return;
      const rect = root.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)));
      root.style.setProperty("--p", String(progress));
      const active = Math.min(panels.length - 1, Math.floor(progress * panels.length));
      panels.forEach((panel, i) => {
        panel.hidden = i !== active;
      });
      if (video && src) {
        if (!video.getAttribute("src")) {
          video.src = src;
          video.load();
        }
        const now = performance.now();
        if (Number.isFinite(video.duration) && !video.seeking && now - lastSeek > 120) {
          const time = progress * video.duration;
          if (Math.abs(video.currentTime - time) > 0.12) {
            video.currentTime = time;
            lastSeek = now;
          }
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const update = () => {
      const active = visible && document.visibilityState === "visible" && !media.matches;
      if (active) {
        root.dataset.enhanced = "true";
        root.dataset.native = String(nativeTimeline);
        if (!nativeTimeline) {
          if (!listening) {
            addEventListener("scroll", schedule, { passive: true });
            addEventListener("resize", schedule);
            listening = true;
          }
          schedule();
        }
      } else {
        if (listening) {
          removeEventListener("scroll", schedule);
          removeEventListener("resize", schedule);
          listening = false;
        }
        cancelAnimationFrame(frame);
        frame = 0;
        if (media.matches) reset();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(root);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    video?.addEventListener("loadedmetadata", schedule);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      video?.removeEventListener("loadedmetadata", schedule);
      if (video) {
        video.removeAttribute("src");
        video.load();
      }
      reset();
    };
  }, [disabled, native, src]);
  return ref;
}

export { useScrollScene };
