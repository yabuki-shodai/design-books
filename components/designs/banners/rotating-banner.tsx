"use client";

import { useState, useRef, type RefObject, useEffect, type FocusEvent } from "react";
import { Play, Pause, ArrowLeft, ArrowRight } from "lucide-react";

/**
 * お知らせ切り替え
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function useCarouselPlayback(
  root: RefObject<HTMLElement | null>,
  {
    enabled = false,
    interval = 5000,
    resetKey,
    blocked = false,
    advance,
  }: {
    enabled?: boolean;
    interval?: number;
    resetKey: number;
    blocked?: boolean;
    advance: () => void;
  },
) {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [activity, setActivity] = useState({ visible: false, reduced: true, thumbnail: true });
  const next = useRef(advance);
  const remaining = useRef(interval);
  const delay = Number.isFinite(interval) ? Math.max(1000, interval) : 5000;
  useEffect(() => {
    next.current = advance;
  }, [advance]);
  useEffect(() => {
    const element = root.current;
    if (!element || element.closest("[inert]")) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const update = () =>
      setActivity({
        visible: inView && document.visibilityState === "visible",
        reduced: media.matches,
        thumbnail: false,
      });
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0.05 },
    );
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    media.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      media.removeEventListener("change", update);
    };
  }, [root]);
  useEffect(() => {
    remaining.current = delay;
  }, [resetKey, delay]);
  const playing =
    enabled &&
    !paused &&
    !hovered &&
    !focused &&
    !blocked &&
    activity.visible &&
    !activity.reduced &&
    !activity.thumbnail;
  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    const timer = window.setTimeout(
      () => {
        remaining.current = delay;
        next.current();
      },
      Math.max(0, remaining.current),
    );
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - start));
    };
  }, [playing, resetKey, delay]);
  return {
    playing,
    paused,
    reduced: activity.reduced,
    thumbnail: activity.thumbnail,
    visible: activity.visible,
    animationAllowed:
      !paused &&
      !hovered &&
      !focused &&
      activity.visible &&
      !activity.reduced &&
      !activity.thumbnail,
    toggle: () => setPaused((value) => !value),
    setPaused,
    interactionProps: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: (event: FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      },
    },
  };
}

function RotatingBanner({ className = "" }: { className?: string }) {
  const messages = [
    { label: "お知らせ", title: "棚卸しに伴う出荷休止のお知らせ", date: "6月28日" },
    { label: "キャンペーン", title: "対象商品は期間中ポイント5倍", date: "7月1日〜7月15日" },
    { label: "イベント", title: "使い方相談会をオンラインで開催します", date: "7月10日 14:00" },
  ];
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const playback = useCarouselPlayback(root, {
    enabled: true,
    interval: 5000,
    resetKey: active,
    advance: () => setActive((index) => (index + 1) % messages.length),
  });
  const current = messages[active];
  return (
    <div
      ref={root}
      {...playback.interactionProps}
      className={`border-y border-neutral-200 bg-white ${className}`}
    >
      <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:gap-5 sm:px-6">
        <span className="w-fit border border-[#51677a] px-2 py-1 text-xs font-semibold text-[#3d566b]">
          {current.label}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold leading-6 text-neutral-950">{current.title}</h2>
          <time className="mt-1 block text-xs text-neutral-500">{current.date}</time>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="前のお知らせ"
            onClick={() => {
              setActive((index) => (index + messages.length - 1) % messages.length);
              playback.setPaused(true);
            }}
            className="grid size-10 place-items-center border border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </button>
          <span className="min-w-10 text-center text-xs tabular-nums text-neutral-600">
            {active + 1} / {messages.length}
          </span>
          <button
            type="button"
            aria-label="次のお知らせ"
            onClick={() => {
              setActive((index) => (index + 1) % messages.length);
              playback.setPaused(true);
            }}
            className="grid size-10 place-items-center border border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2"
          >
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            aria-label={playback.paused ? "自動切り替えを再開" : "自動切り替えを停止"}
            aria-pressed={playback.paused}
            onClick={playback.toggle}
            className="grid size-10 place-items-center border border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2"
          >
            {playback.paused ? (
              <Play aria-hidden="true" className="size-4" />
            ) : (
              <Pause aria-hidden="true" className="size-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function RotatingBannerExample() {
  return <RotatingBanner {...{}} />;
}

export { RotatingBanner };
export { RotatingBannerExample as Example };
