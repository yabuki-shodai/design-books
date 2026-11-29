"use client";

import {
  type ReactNode,
  useRef,
  useState,
  type RefObject,
  useEffect,
  type FocusEvent,
  useLayoutEffect,
  type CSSProperties,
} from "react";
import { ChevronUp, ChevronLeft, ChevronDown, ChevronRight, Play, Pause } from "lucide-react";
import Image from "next/image";

/**
 * マーキーカルーセル
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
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

function CarouselLogoSlide({ name }: { name: string }) {
  return (
    <div className="flex min-h-32 items-center justify-center rounded-xl border border-neutral-200 bg-white px-6 py-8 text-center text-xl font-semibold tracking-wide text-neutral-600">
      {name}
    </div>
  );
}

const defaultSlides: CarouselSlide[] = [
  { id: "logo-0", label: "SDIBlog", content: <CarouselLogoSlide name="SDIBlog" /> },
  { id: "logo-1", label: "AOYAMA", content: <CarouselLogoSlide name="AOYAMA" /> },
  { id: "logo-2", label: "NORTH", content: <CarouselLogoSlide name="NORTH" /> },
  { id: "logo-3", label: "KOMOREBI", content: <CarouselLogoSlide name="KOMOREBI" /> },
  { id: "logo-4", label: "STUDIO 24", content: <CarouselLogoSlide name="STUDIO 24" /> },
  { id: "logo-5", label: "KURUMI", content: <CarouselLogoSlide name="KURUMI" /> },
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

type CarouselNavigation = "arrows" | "dots" | "progress" | "pagination" | "thumbnails" | "none";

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

function MarqueeViewport({
  slides,
  initialSlide = 0,
  slidesToShow = 4,
  gap = 24,
  autoplay = true,
  showArrows = true,
  className = "",
  label = "コンテンツ",
  pixelsPerSecond = 32,
}: CarouselProps & {
  slides: readonly CarouselSlide[];
  pixelsPerSecond?: number;
}) {
  const root = useRef<HTMLElement>(null),
    viewport = useRef<HTMLDivElement>(null),
    track = useRef<HTMLDivElement>(null),
    originals = useRef<HTMLDivElement>(null);
  const [geometry, setGeometry] = useState({ width: 240, distance: 0, visible: 1 });
  const [active, setActive] = useState(() => carouselIndex(initialSlide, slides.length));
  const [visibleIds, setVisibleIds] = useState<number[]>([active]);
  const initialized = useRef(false);
  const speed = Number.isFinite(pixelsPerSecond) ? Math.max(8, pixelsPerSecond) : 32;
  const space = Number.isFinite(gap) ? Math.max(0, gap) : 24;
  const playback = useCarouselPlayback(root, {
    enabled: false,
    resetKey: active,
    advance: () => {},
  });
  const running =
    autoplay && playback.animationAllowed && geometry.distance > 0 && slides.length > 1;
  const clones = slides.slice(0, Math.min(slides.length, Math.ceil(geometry.visible) + 1));
  useLayoutEffect(() => {
    if (!viewport.current || !originals.current || root.current?.closest("[inert]")) return;
    const measure = () => {
      const width = viewport.current!.clientWidth;
      const visible = Math.min(
        slides.length || 1,
        width < 480 ? 1.5 : width < 800 ? Math.min(3, slidesToShow) : Math.max(1, slidesToShow),
      );
      const itemWidth = Math.max(100, (width - space * (visible - 1)) / Math.max(1, visible));
      const distance = originals.current!.offsetWidth + space;
      setGeometry((current) =>
        current.width === itemWidth && current.distance === distance && current.visible === visible
          ? current
          : { width: itemWidth, distance, visible },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport.current);
    observer.observe(originals.current);
    return () => observer.disconnect();
  }, [slides.length, slidesToShow, space]);
  useLayoutEffect(() => {
    if (initialized.current || !geometry.distance) return;
    const animation = track.current?.getAnimations()[0];
    if (animation) {
      animation.currentTime =
        ((carouselIndex(initialSlide, slides.length) * (geometry.width + space)) / speed) * 1000;
      initialized.current = true;
    }
  }, [geometry.distance, geometry.width, initialSlide, slides.length, space, speed]);
  useEffect(() => {
    if (running || !viewport.current || !originals.current) return;
    const bounds = viewport.current.getBoundingClientRect();
    const visible = [...originals.current.children].flatMap((child, index) => {
      const rect = child.getBoundingClientRect();
      return rect.right > bounds.left + 8 && rect.left < bounds.right - 8 ? [index] : [];
    });
    setVisibleIds(visible);
    const animation = track.current?.getAnimations()[0];
    if (animation && geometry.distance)
      setActive(
        carouselIndex(
          Math.floor(
            (((Number(animation.currentTime ?? 0) / 1000) * speed) % geometry.distance) /
              (geometry.width + space),
          ),
          slides.length,
        ),
      );
  }, [running, geometry.distance, geometry.width, active, slides.length, space, speed]);
  function select(index: number) {
    const next = carouselIndex(index, slides.length);
    playback.setPaused(true);
    setActive(next);
    const animation = track.current?.getAnimations()[0];
    if (animation) animation.currentTime = ((next * (geometry.width + space)) / speed) * 1000;
  }
  const style = {
    "--marquee-gap": `${space}px`,
    "--marquee-width": `${geometry.width}px`,
    "--marquee-distance": `${geometry.distance}px`,
    animation: `design-marquee-flow ${Math.max(1, geometry.distance / speed)}s linear infinite`,
    animationPlayState: running ? "running" : "paused",
    transform:
      playback.reduced || playback.thumbnail
        ? `translateX(-${active * (geometry.width + space)}px)`
        : undefined,
  } as CSSProperties;
  return (
    <section
      ref={root}
      role="region"
      aria-label={label}
      aria-roledescription="カルーセル"
      className={`w-full min-w-0 ${className}`}
      {...playback.interactionProps}
    >
      <style>{`@keyframes design-marquee-flow{from{transform:translateX(0)}to{transform:translateX(calc(-1 * var(--marquee-distance)))}}@media(prefers-reduced-motion:reduce){.design-marquee-track{animation:none!important}}[inert] .design-marquee-track{animation:none!important}`}</style>
      <div
        ref={viewport}
        tabIndex={0}
        aria-label="矢印キーでスクロール位置を変更"
        className="overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-blue-600"
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            select(active + (event.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        <div
          ref={track}
          className="design-marquee-track flex w-max gap-[var(--marquee-gap)]"
          style={style}
        >
          <div ref={originals} className="flex shrink-0 gap-[var(--marquee-gap)]">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="スライド"
                aria-label={slide.label}
                aria-hidden={running || !visibleIds.includes(index)}
                inert={running || !visibleIds.includes(index)}
                className="w-[var(--marquee-width)] shrink-0"
              >
                {slide.content}
              </div>
            ))}
          </div>
          <div aria-hidden="true" inert className="flex shrink-0 gap-[var(--marquee-gap)]">
            {clones.map((slide) => (
              <div
                key={slide.id}
                className="w-[var(--marquee-width)] shrink-0"
                ref={(node) => {
                  node
                    ?.querySelectorAll("[id]")
                    .forEach((element) => element.removeAttribute("id"));
                }}
              >
                {slide.content}
              </div>
            ))}
          </div>
        </div>
      </div>
      <CarouselControls
        slides={slides}
        active={active}
        positions={Math.max(1, slides.length)}
        navigation="arrows"
        previous={() => select(active - 1)}
        next={() => select(active + 1)}
        select={select}
        previousDisabled={slides.length < 2}
        nextDisabled={slides.length < 2}
        showArrows={showArrows}
        showDots={false}
        autoplay={autoplay}
        paused={playback.paused}
        playing={running}
        toggle={playback.toggle}
      />
    </section>
  );
}

function MarqueeCarousel({ slides = defaultSlides, className = "", ...props }: CarouselProps = {}) {
  return (
    <MarqueeViewport
      slides={slides}
      autoplay
      slidesToShow={4}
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

function MarqueeCarouselPreview() {
  return (
    <CarouselPreviewFrame>
      <MarqueeCarousel />
    </CarouselPreviewFrame>
  );
}

export { MarqueeCarousel };
export { MarqueeCarouselPreview as Example };
