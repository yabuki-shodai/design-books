"use client";

import {
  type ReactNode,
  useRef,
  useState,
  type RefObject,
  useEffect,
  type FocusEvent,
  useLayoutEffect,
  useEffectEvent,
  type PointerEvent,
  type KeyboardEvent,
  type CSSProperties,
} from "react";
import Image from "next/image";
import { ChevronUp, ChevronLeft, ChevronDown, ChevronRight, Play, Pause } from "lucide-react";

/**
 * Scroll Snapカルーセル
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

type CarouselSlide = {
  id: string;
  label: string;
  content: ReactNode;
  thumbnail?: {
    src: string;
    alt: string;
  };
  thumbnailContent?: ReactNode;
};

function CarouselImageSlide({
  src,
  title,
  subtitle,
  href,
  variant = "photo",
}: {
  src: string;
  title: string;
  subtitle?: string;
  href?: string;
  variant?: "photo" | "hero" | "article" | "story";
}) {
  const overlay = variant === "hero" || variant === "story";
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white">
      <div
        className={`relative overflow-hidden bg-neutral-100 ${variant === "story" ? "aspect-[3/4]" : variant === "hero" ? "aspect-[21/10] min-h-64" : "aspect-[16/9]"}`}
      >
        <div
          data-parallax-layer
          className="absolute -inset-x-[15%] inset-y-0 motion-reduce:transition-none"
          style={{ transition: "transform var(--carousel-duration, 400ms) ease" }}
        >
          <Image
            src={src}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 960px"
            unoptimized
          />
        </div>
        {overlay && (
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-6 pt-20 text-white">
            <h3 className="text-xl font-medium sm:text-3xl">{title}</h3>
            {subtitle && <p className="mt-3 text-sm">{subtitle}</p>}
            {href && (
              <a
                href={href}
                className="mt-4 inline-block rounded border border-white/60 px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-white"
              >
                詳しく見る
              </a>
            )}
          </div>
        )}
      </div>
      {!overlay && (
        <div className="space-y-2 p-4">
          <h3 className="text-sm font-medium text-neutral-900">
            {href ? (
              <a
                href={href}
                className="rounded hover:underline focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          {subtitle && <p className="text-xs leading-6 text-neutral-500">{subtitle}</p>}
        </div>
      )}
    </article>
  );
}

const defaultSlides: CarouselSlide[] = [
  {
    id: "meeting",
    label: "ミーティングルーム",
    thumbnail: {
      src: "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-1.svg",
      alt: "ミーティングルーム",
    },
    content: (
      <CarouselImageSlide
        src="https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-1.svg"
        title="ミーティングルーム"
        variant="photo"
      />
    ),
  },
  {
    id: "work",
    label: "ワークスペース",
    thumbnail: {
      src: "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-2.svg",
      alt: "ワークスペース",
    },
    content: (
      <CarouselImageSlide
        src="https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-2.svg"
        title="ワークスペース"
        variant="photo"
      />
    ),
  },
  {
    id: "lounge",
    label: "ラウンジ",
    thumbnail: {
      src: "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-3.svg",
      alt: "ラウンジ",
    },
    content: (
      <CarouselImageSlide
        src="https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-3.svg"
        title="ラウンジ"
        variant="photo"
      />
    ),
  },
  {
    id: "private",
    label: "個室ブース",
    thumbnail: {
      src: "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-1.svg",
      alt: "個室ブース",
    },
    content: (
      <CarouselImageSlide
        src="https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-1.svg"
        title="個室ブース"
        variant="photo"
      />
    ),
  },
  {
    id: "shared",
    label: "共用デスク",
    thumbnail: {
      src: "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-2.svg",
      alt: "共用デスク",
    },
    content: (
      <CarouselImageSlide
        src="https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-2.svg"
        title="共用デスク"
        variant="photo"
      />
    ),
  },
  {
    id: "relax",
    label: "休憩スペース",
    thumbnail: {
      src: "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-3.svg",
      alt: "休憩スペース",
    },
    content: (
      <CarouselImageSlide
        src="https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-3.svg"
        title="休憩スペース"
        variant="photo"
      />
    ),
  },
];

type CarouselProps = {
  slides?: readonly CarouselSlide[];
  initialSlide?: number;
  slidesToShow?: number;
  gap?: number;
  autoplay?: boolean;
  interval?: number;
  loop?: boolean;
  duration?: number;
  showArrows?: boolean;
  showDots?: boolean;
  direction?: "horizontal" | "vertical";
  className?: string;
  label?: string;
};

type Layout = "single" | "multi" | "centered" | "peek" | "full" | "vertical" | "cards";

type CarouselNavigation = "arrows" | "dots" | "progress" | "pagination" | "thumbnails" | "none";

function carouselIndex(index: number, count: number, loop = true) {
  if (count <= 0) return 0;
  const value = Number.isFinite(index) ? Math.trunc(index) : 0;
  return loop ? ((value % count) + count) % count : Math.max(0, Math.min(count - 1, value));
}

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

type Props = {
  slides: readonly CarouselSlide[];
  active: number;
  positions: number;
  navigation: CarouselNavigation;
  previous: () => void;
  next: () => void;
  select: (index: number) => void;
  previousDisabled: boolean;
  nextDisabled: boolean;
  showArrows: boolean;
  showDots: boolean;
  autoplay: boolean;
  paused: boolean;
  playing: boolean;
  toggle: () => void;
  vertical?: boolean;
};

function CarouselControls({
  slides,
  active,
  positions,
  navigation,
  previous,
  next,
  select,
  previousDisabled,
  nextDisabled,
  showArrows,
  showDots,
  autoplay,
  paused,
  playing,
  toggle,
  vertical,
}: Props) {
  const Prev = vertical ? ChevronUp : ChevronLeft,
    Next = vertical ? ChevronDown : ChevronRight;
  const button =
    "inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-35";
  return (
    <div data-carousel-controls className="mt-4 space-y-3">
      {navigation === "progress" && (
        <div
          role="progressbar"
          aria-label="スライドの進捗"
          aria-valuemin={1}
          aria-valuemax={positions}
          aria-valuenow={Math.min(active + 1, positions)}
          className="h-1 overflow-hidden rounded-full bg-neutral-200"
        >
          <div
            className="h-full bg-neutral-900 motion-safe:transition-[width]"
            style={{ width: `${Math.min(1, (active + 1) / positions) * 100}%` }}
          />
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div data-carousel-arrows className="flex items-center gap-2">
          {showArrows && (
            <>
              <button
                type="button"
                aria-label="前のスライド"
                disabled={previousDisabled}
                onClick={previous}
                className={button}
              >
                <Prev aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                aria-label="次のスライド"
                disabled={nextDisabled}
                onClick={next}
                className={button}
              >
                <Next aria-hidden="true" className="size-4" />
              </button>
            </>
          )}
          {autoplay && (
            <button
              type="button"
              aria-label={paused ? "自動再生を再開" : "自動再生を停止"}
              aria-pressed={!paused}
              onClick={toggle}
              className={button}
            >
              {paused ? (
                <Play aria-hidden="true" className="size-4" />
              ) : (
                <Pause aria-hidden="true" className="size-4" />
              )}
            </button>
          )}
        </div>
        {showDots && (
          <div className="flex flex-wrap justify-center gap-1">
            {Array.from({ length: positions }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`スライド${index + 1}を表示`}
                aria-current={active === index ? "true" : undefined}
                onClick={() => select(index)}
                className="rounded-full p-2 focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                <span
                  className={`block h-2 rounded-full ${active === index ? "w-5 bg-neutral-900" : "w-2 bg-neutral-300"}`}
                />
              </button>
            ))}
          </div>
        )}
        <span
          role="status"
          aria-live={playing ? "off" : "polite"}
          aria-atomic="true"
          className={
            navigation === "pagination" ? "text-sm text-neutral-600 tabular-nums" : "sr-only"
          }
        >
          {slides.length ? active + 1 : 0} / {slides.length}
        </span>
      </div>
      {navigation === "thumbnails" && (
        <div aria-label="スライドを選択" className="flex gap-2 overflow-x-auto py-1">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`${slide.label}を表示`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => select(index)}
              className={`shrink-0 rounded-md border-2 p-1 focus-visible:outline-2 focus-visible:outline-blue-600 ${active === index ? "border-neutral-900" : "border-transparent"}`}
            >
              {slide.thumbnail ? (
                <Image
                  src={slide.thumbnail.src}
                  alt={slide.thumbnail.alt}
                  width={80}
                  height={52}
                  className="h-13 w-20 rounded object-cover"
                  unoptimized
                />
              ) : (
                <span className="flex h-13 w-20 items-center justify-center rounded bg-neutral-100 text-sm">
                  {slide.thumbnailContent ?? index + 1}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ScrollCarousel({
  slides,
  initialSlide = 0,
  slidesToShow = 3,
  gap = 16,
  autoplay = false,
  interval = 5000,
  loop = false,
  duration = 400,
  showArrows = true,
  showDots,
  direction = "horizontal",
  className = "",
  label = "コンテンツ",
  layout = "single",
  navigation = "dots",
  draggable = false,
  showScrollbar = false,
}: CarouselProps & {
  slides: readonly CarouselSlide[];
  layout?: Layout;
  navigation?: CarouselNavigation;
  draggable?: boolean;
  showScrollbar?: boolean;
}) {
  const root = useRef<HTMLElement>(null),
    viewport = useRef<HTMLDivElement>(null);
  const vertical = direction === "vertical" || layout === "vertical";
  const centered = layout === "centered" || layout === "peek";
  const multi = layout === "multi" || layout === "cards";
  const desired = multi
    ? Math.max(1, Math.min(slides.length || 1, Math.floor(slidesToShow) || 1))
    : 1;
  const space = Number.isFinite(gap) ? Math.max(0, gap) : 16;
  const [visibleCount, setVisibleCount] = useState(1),
    [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(() => carouselIndex(initialSlide, slides.length, loop));
  const activeRef = useRef(active);
  const animationFrame = useRef<number | undefined>(undefined),
    animating = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const drag = useRef<{
    id: number;
    start: number;
    cross: number;
    scroll: number;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false),
    suppressTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined),
    settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const canScroll = slides.length > visibleCount;
  const clones = enhanced && loop && canScroll ? Math.min(visibleCount, slides.length) : 0;
  const positions = loop
    ? Math.max(1, slides.length)
    : Math.max(1, slides.length - visibleCount + 1);
  const playback = useCarouselPlayback(root, {
    enabled: autoplay,
    interval,
    resetKey: active,
    blocked: dragging || scrolling || !canScroll || (!loop && active >= positions - 1),
    advance: () => move(1),
  });
  function setPosition(index: number) {
    const next = carouselIndex(index, loop ? slides.length : positions, loop);
    activeRef.current = next;
    setActive((current) => (current === next ? current : next));
  }
  function coordinate(position: number) {
    const node = viewport.current,
      child = node?.children[position] as HTMLElement | undefined;
    if (!node || !child) return 0;
    if (vertical) return child.offsetTop;
    return child.offsetLeft - (centered ? (node.clientWidth - child.offsetWidth) / 2 : 0);
  }
  function scrollToPosition(position: number, smooth: boolean) {
    const node = viewport.current;
    if (!node) return;
    const target = Math.max(0, coordinate(position));
    if (animationFrame.current !== undefined) cancelAnimationFrame(animationFrame.current);
    animationFrame.current = undefined;
    animating.current = false;
    node.style.scrollSnapType = "";
    const from = vertical ? node.scrollTop : node.scrollLeft;
    const time = Number.isFinite(duration) ? Math.max(0, duration) : 400;
    if (!smooth || playback.reduced || time === 0 || Math.abs(from - target) < 1) {
      node.scrollTo({ [vertical ? "top" : "left"]: target, behavior: "auto" });
      return;
    }
    animating.current = true;
    node.style.scrollSnapType = "none";
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const progress = Math.min(1, (now - start) / time);
      const value = from + (target - from) * (1 - Math.pow(1 - progress, 3));
      if (vertical) node.scrollTop = value;
      else node.scrollLeft = value;
      if (progress < 1) animationFrame.current = requestAnimationFrame(tick);
      else {
        animationFrame.current = undefined;
        animating.current = false;
        node.style.scrollSnapType = "";
        settled();
      }
    };
    animationFrame.current = requestAnimationFrame(tick);
  }
  function select(index: number) {
    if (!slides.length) return;
    const next = carouselIndex(index, positions, loop);
    if (viewport.current?.contains(document.activeElement))
      viewport.current.focus({ preventScroll: true });
    setPosition(next);
    scrollToPosition(clones + next, true);
  }
  function move(delta: number) {
    if (!canScroll) return;
    const next = activeRef.current + delta;
    if (loop && clones) {
      setPosition(next);
      scrollToPosition(Math.max(0, Math.min(slides.length + clones * 2 - 1, clones + next)), true);
    } else select(next);
  }
  function closestPosition() {
    const node = viewport.current,
      first = node?.children[0] as HTMLElement | undefined;
    if (!node || !first) return 0;
    const step = (vertical ? first.offsetHeight : first.offsetWidth) + space;
    return Math.max(
      0,
      Math.min(
        node.children.length - 1,
        Math.round(
          ((vertical ? node.scrollTop : node.scrollLeft) - coordinate(0)) / Math.max(1, step),
        ),
      ),
    );
  }
  function settled() {
    if (drag.current?.moved || animating.current) return;
    setScrolling(false);
    const physical = closestPosition();
    const logical = carouselIndex(physical - clones, loop ? slides.length : positions, loop);
    setPosition(logical);
    if (clones && (physical < clones || physical >= slides.length + clones))
      scrollToPosition(clones + logical, false);
  }
  useLayoutEffect(() => {
    const node = viewport.current;
    if (!node) return;
    const thumbnail = !!root.current?.closest("[inert]");
    const measure = () => {
      const value =
        Number.parseFloat(getComputedStyle(node).getPropertyValue("--carousel-count")) || 1;
      setVisibleCount(Math.max(1, Math.min(slides.length || 1, value)));
      if (!thumbnail) setEnhanced(true);
    };
    measure();
    if (thumbnail) return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [desired, multi, slides.length]);
  const synchronizePosition = useEffectEvent(() => {
    setPosition(activeRef.current);
    scrollToPosition(clones + carouselIndex(activeRef.current, positions, loop), false);
  });
  useLayoutEffect(() => {
    synchronizePosition();
  }, [clones, visibleCount, slides.length, vertical, centered, positions, loop]);
  const finishScroll = useEffectEvent(() => settled());
  useEffect(() => {
    const node = viewport.current;
    if (!node || root.current?.closest("[inert]")) return;
    const finish = () => finishScroll();
    node.addEventListener("scrollend", finish);
    return () => {
      node.removeEventListener("scrollend", finish);
      clearTimeout(settleTimer.current);
      clearTimeout(suppressTimer.current);
      if (animationFrame.current !== undefined) cancelAnimationFrame(animationFrame.current);
      animating.current = false;
      node.style.scrollSnapType = "";
    };
  }, [clones, visibleCount, slides.length, vertical, centered]);
  useEffect(() => {
    root.current?.querySelectorAll("video").forEach((video) => {
      if (video.closest("[inert]") || !playback.visible || playback.thumbnail) video.pause();
    });
  }, [active, visibleCount, playback.visible, playback.thumbnail]);
  const stopHiddenAnimation = useEffectEvent(() => {
    if (playback.visible || animationFrame.current === undefined) return;
    cancelAnimationFrame(animationFrame.current);
    animationFrame.current = undefined;
    animating.current = false;
    if (viewport.current) viewport.current.style.scrollSnapType = "";
    settled();
  });
  useEffect(() => {
    stopHiddenAnimation();
  }, [playback.visible]);
  function onScroll() {
    if (animating.current) return;
    setScrolling(true);
    setPosition(closestPosition() - clones);
    if (viewport.current && !("onscrollend" in viewport.current)) {
      clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(settled, 160);
    }
  }
  function pointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    setDragging(true);
    if (
      !draggable ||
      !canScroll ||
      (event.target as HTMLElement).closest("input,textarea,select,video,[contenteditable=true]")
    )
      return;
    if (animationFrame.current !== undefined) cancelAnimationFrame(animationFrame.current);
    animationFrame.current = undefined;
    animating.current = false;
    event.currentTarget.style.scrollSnapType = "";
    drag.current = {
      id: event.pointerId,
      start: vertical ? event.clientY : event.clientX,
      cross: vertical ? event.clientX : event.clientY,
      scroll: vertical ? event.currentTarget.scrollTop : event.currentTarget.scrollLeft,
      moved: false,
    };
  }
  function pointerMove(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const distance = (vertical ? event.clientY : event.clientX) - current.start;
    const cross = (vertical ? event.clientX : event.clientY) - current.cross;
    if (!current.moved && (Math.abs(distance) < 7 || Math.abs(distance) <= Math.abs(cross))) return;
    if (!current.moved) {
      current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.style.scrollSnapType = "none";
      setDragging(true);
    }
    event.preventDefault();
    if (vertical) event.currentTarget.scrollTop = current.scroll - distance;
    else event.currentTarget.scrollLeft = current.scroll - distance;
  }
  function pointerEnd(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    drag.current = null;
    setDragging(false);
    if (!current?.moved) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
    event.currentTarget.style.scrollSnapType = "";
    scrollToPosition(closestPosition(), true);
    suppressClick.current = true;
    clearTimeout(suppressTimer.current);
    suppressTimer.current = setTimeout(() => {
      suppressClick.current = false;
    }, 0);
  }
  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      (event.target as HTMLElement).closest("input,textarea,select,video,[contenteditable=true]")
    )
      return;
    const previous = vertical ? "ArrowUp" : "ArrowLeft",
      next = vertical ? "ArrowDown" : "ArrowRight";
    if (event.key === previous || event.key === next) {
      event.preventDefault();
      move(event.key === previous ? -1 : 1);
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      select(event.key === "Home" ? 0 : positions - 1);
    }
  }
  const rendered = Array.from({ length: slides.length + clones * 2 }, (_, position) => ({
    position,
    logical: carouselIndex(position - clones, slides.length),
    clone: position < clones || position >= slides.length + clones,
  }));
  const variables = {
    "--carousel-desired": desired,
    "--carousel-tablet": Math.min(2, desired),
    "--carousel-gap": `${space}px`,
    "--carousel-duration": `${Math.max(0, duration)}ms`,
  } as CSSProperties;
  return (
    <section
      ref={root}
      role="region"
      aria-roledescription="カルーセル"
      aria-label={label}
      className={`@container/carousel w-full min-w-0 ${className}`}
      style={variables}
      {...playback.interactionProps}
    >
      {!slides.length ? (
        <p className="p-6 text-sm text-neutral-500">表示するスライドがありません。</p>
      ) : (
        <>
          <div
            ref={viewport}
            tabIndex={0}
            aria-label="矢印キーでスライドを切り替え"
            onKeyDown={keyDown}
            onScroll={onScroll}
            onPointerDown={pointerDown}
            onPointerMove={pointerMove}
            onPointerUp={pointerEnd}
            onPointerCancel={pointerEnd}
            onClickCapture={(event) => {
              if (suppressClick.current) {
                event.preventDefault();
                event.stopPropagation();
              }
            }}
            className={`relative flex gap-[var(--carousel-gap)] rounded-xl [--carousel-count:1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${multi ? "@min-[40rem]/carousel:[--carousel-count:var(--carousel-tablet)] @min-[56rem]/carousel:[--carousel-count:var(--carousel-desired)]" : ""} ${vertical ? "h-[28rem] snap-y snap-mandatory flex-col overflow-x-hidden overflow-y-auto" : "snap-x snap-mandatory overflow-x-auto overflow-y-hidden"} ${centered && !vertical ? "px-[12%] scroll-px-[12%]" : ""} ${draggable ? "cursor-grab select-none active:cursor-grabbing" : ""} ${showScrollbar ? "[scrollbar-width:thin]" : "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden"}`}
            style={{
              touchAction: draggable
                ? vertical
                  ? "pan-x pinch-zoom"
                  : "pan-y pinch-zoom"
                : "auto",
            }}
          >
            {rendered.map(({ position, logical, clone }) => {
              const slide = slides[logical];
              const visible = loop
                ? carouselIndex(logical - active, slides.length) < visibleCount
                : logical >= active && logical < active + visibleCount;
              return (
                <div
                  key={`${clone ? "clone" : "slide"}-${slide.id}-${position}`}
                  data-slide-position={position}
                  role="group"
                  aria-roledescription="スライド"
                  aria-label={`${logical + 1} / ${slides.length}：${slide.label}`}
                  aria-hidden={!visible || clone}
                  inert={!visible || clone}
                  ref={
                    clone
                      ? (node) => {
                          node
                            ?.querySelectorAll("[id]")
                            .forEach((element) => element.removeAttribute("id"));
                        }
                      : undefined
                  }
                  className={`min-w-0 shrink-0 grow-0 basis-[calc((100%-(var(--carousel-count)-1)*var(--carousel-gap))/var(--carousel-count))] ${centered ? "snap-center" : "snap-start"} ${vertical ? "min-h-0 overflow-auto" : ""} ${layout === "centered" ? `origin-center motion-safe:transition-[transform,opacity] motion-reduce:transition-none ${logical === active ? "scale-100 opacity-100" : "scale-90 opacity-60"}` : ""}`}
                  style={{ transitionDuration: `${Math.max(0, duration)}ms` }}
                >
                  {slide.content}
                </div>
              );
            })}
          </div>
          <CarouselControls
            slides={slides}
            active={active}
            positions={positions}
            navigation={navigation}
            previous={() => move(-1)}
            next={() => move(1)}
            select={select}
            previousDisabled={!canScroll || (!loop && active === 0)}
            nextDisabled={!canScroll || (!loop && active >= positions - 1)}
            showArrows={showArrows}
            showDots={showDots ?? navigation === "dots"}
            autoplay={autoplay}
            paused={playback.paused}
            playing={playback.playing}
            toggle={playback.toggle}
            vertical={vertical}
          />
        </>
      )}
    </section>
  );
}

function ScrollSnapCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <ScrollCarousel
      slides={slides}
      layout="multi"
      showScrollbar
      navigation="none"
      showArrows={false}
      showDots={false}
      {...props}
      className={` ${className}`}
    />
  );
}

function CarouselPreviewFrame({
  children,
  fullWidth = false,
}: {
  children: ReactNode;
  fullWidth?: boolean;
}) {
  return (
    <div className={fullWidth ? "w-full min-w-0" : "mx-auto w-full min-w-0 max-w-6xl p-4 sm:p-6"}>
      {children}
    </div>
  );
}

function ScrollSnapCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <ScrollSnapCarousel />
    </CarouselPreviewFrame>
  );
}

export { ScrollSnapCarousel };
export { ScrollSnapCarouselPreview as Example };
