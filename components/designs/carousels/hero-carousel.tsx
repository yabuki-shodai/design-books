"use client";

import {
  type ReactNode,
  useRef,
  useState,
  type RefObject,
  useEffect,
  type FocusEvent,
  type KeyboardEvent,
  useLayoutEffect,
  type CSSProperties,
} from "react";
import Image from "next/image";
import { ChevronUp, ChevronLeft, ChevronDown, ChevronRight, Play, Pause } from "lucide-react";

/**
 * ヒーローカルーセル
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
        variant="hero"
        href="/categories/form"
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
        variant="hero"
        href="/categories/form"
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
        variant="hero"
        href="/categories/form"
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

type CarouselEffect = "fade" | "coverflow" | "rotate3d" | "scale" | "stack" | "parallax";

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

function StageCarousel({
  slides,
  effect = "fade",
  initialSlide = 0,
  autoplay = false,
  interval = 5000,
  loop = false,
  duration = 500,
  showArrows = true,
  showDots = true,
  navigation = "dots",
  className = "",
  label = "コンテンツ",
  story = false,
}: CarouselProps & {
  slides: readonly CarouselSlide[];
  effect?: CarouselEffect;
  navigation?: CarouselNavigation;
  story?: boolean;
}) {
  const root = useRef<HTMLElement>(null);
  const [cursor, setCursor] = useState(() => carouselIndex(initialSlide, slides.length, loop));
  const [previous, setPrevious] = useState(() => carouselIndex(initialSlide, slides.length, loop));
  const [width, setWidth] = useState(800);
  const active = carouselIndex(cursor, slides.length, loop);
  const playback = useCarouselPlayback(root, {
    enabled: autoplay,
    interval,
    resetKey: cursor,
    blocked: slides.length < 2 || (!loop && active === slides.length - 1),
    advance: () => move(1),
  });
  function protectFocus() {
    if (
      root.current?.contains(document.activeElement) &&
      (document.activeElement as HTMLElement | null)?.closest('[aria-roledescription="スライド"]')
    )
      root.current.focus({ preventScroll: true });
  }
  function move(delta: number) {
    if (slides.length < 2) return;
    protectFocus();
    setPrevious(active);
    setCursor((current) =>
      loop ? current + delta : carouselIndex(current + delta, slides.length, false),
    );
  }
  function select(index: number) {
    protectFocus();
    const target = carouselIndex(index, slides.length, false);
    setPrevious(active);
    setCursor((current) => {
      if (!loop) return target;
      let distance = target - carouselIndex(current, slides.length);
      if (distance > slides.length / 2) distance -= slides.length;
      if (distance < -slides.length / 2) distance += slides.length;
      return current + distance;
    });
  }
  function keyDown(event: KeyboardEvent<HTMLElement>) {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      (event.target as HTMLElement).closest("input,textarea,select,video,[contenteditable=true]")
    )
      return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      select(event.key === "Home" ? 0 : slides.length - 1);
    }
  }
  useLayoutEffect(() => {
    const node = root.current;
    if (!node || node.closest("[inert]") || effect !== "rotate3d") return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, [effect]);
  useEffect(() => {
    root.current?.querySelectorAll("video").forEach((video) => {
      if (video.closest("[inert]") || !playback.visible || playback.thumbnail) video.pause();
    });
  }, [active, playback.visible, playback.thumbnail]);
  const distance = (index: number) => {
    let delta = index - active;
    if (loop && delta > slides.length / 2) delta -= slides.length;
    if (loop && delta < -slides.length / 2) delta += slides.length;
    return delta;
  };
  const rendered = slides
    .map((slide, index) => ({ slide, index, delta: distance(index) }))
    .filter(({ index, delta }) => Math.abs(delta) <= 1 || index === previous);
  const speed =
    playback.reduced || playback.thumbnail || !playback.visible ? 0 : Math.max(0, duration);
  const radius =
    slides.length > 2
      ? Math.max(100, Math.min(700, (width * 0.76) / (2 * Math.tan(Math.PI / slides.length))))
      : Math.max(100, width * 0.38);
  const angle = 360 / Math.max(1, slides.length);
  const transform = (index: number, delta: number) => {
    switch (effect) {
      case "rotate3d":
        return `rotateY(${index * angle}deg) translateZ(${radius}px)`;
      case "coverflow":
        return `translateX(${delta * 65}%) translateZ(${-Math.abs(delta) * 160}px) rotateY(${delta * -38}deg) scale(${delta === 0 ? 1 : 0.82})`;
      case "scale":
        return `scale(${delta === 0 ? 1 : 0.88})`;
      case "stack":
        return delta < 0
          ? "translateX(-110%) rotate(-8deg)"
          : `translateY(${Math.min(delta, 2) * 12}px) scale(${1 - Math.min(Math.abs(delta), 2) * 0.045})`;
      case "parallax":
        return `translateX(${delta * 100}%)`;
      default:
        return "none";
    }
  };
  return (
    <section
      ref={root}
      role="region"
      aria-roledescription="カルーセル"
      aria-label={label}
      tabIndex={0}
      onKeyDown={keyDown}
      className={`w-full min-w-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${className}`}
      style={{ "--carousel-duration": `${speed}ms` } as CSSProperties}
      {...playback.interactionProps}
    >
      <style>{`@keyframes design-carousel-fade{from{opacity:0}to{opacity:1}}@keyframes design-carousel-scale{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}@keyframes design-story-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}@media(prefers-reduced-motion:reduce){.design-carousel-enter,.design-story-fill{animation:none!important;transition:none!important}}[inert] .design-carousel-enter,[inert] .design-story-fill{animation:none!important}`}</style>
      {story && (
        <div aria-label="ストーリーを選択" className="mb-3 flex gap-1.5">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`${slide.label}を表示`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => select(index)}
              className="relative h-5 min-w-0 flex-1 rounded-full py-2 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <span className="relative block h-1 overflow-hidden rounded-full bg-neutral-200">
                <span
                  key={index === active ? cursor : `bar-${index}`}
                  className={`absolute inset-0 origin-left bg-neutral-900 ${index === active ? "design-story-fill" : ""}`}
                  style={{
                    transform: `scaleX(${index < active ? 1 : 0})`,
                    animation:
                      index === active && !playback.reduced && !playback.thumbnail
                        ? `design-story-progress ${Math.max(1000, interval)}ms linear both`
                        : undefined,
                    animationPlayState: playback.playing ? "running" : "paused",
                  }}
                />
              </span>
            </button>
          ))}
        </div>
      )}
      {!slides.length ? (
        <p className="p-6 text-sm text-neutral-500">表示するスライドがありません。</p>
      ) : (
        <>
          <div
            className={`overflow-hidden rounded-xl ${effect === "stack" ? "p-4 pb-10" : ""}`}
            style={{ perspective: "1200px" }}
          >
            <div
              className="grid motion-reduce:transition-none"
              style={{
                transformStyle: effect === "rotate3d" ? "preserve-3d" : undefined,
                transform:
                  effect === "rotate3d"
                    ? `translateZ(-${radius}px) rotateY(${-cursor * angle}deg)`
                    : undefined,
                transition: effect === "rotate3d" ? `transform ${speed}ms ease` : undefined,
              }}
            >
              {rendered.map(({ slide, index, delta }) => (
                <div
                  key={slide.id}
                  role="group"
                  aria-roledescription="スライド"
                  aria-label={`${index + 1} / ${slides.length}：${slide.label}`}
                  aria-hidden={index !== active}
                  inert={index !== active}
                  className={`col-start-1 row-start-1 min-w-0 motion-reduce:transition-none ${effect === "coverflow" || effect === "rotate3d" ? "mx-auto w-[76%]" : "w-full"} ${index === active && (effect === "fade" || effect === "scale") ? "design-carousel-enter" : ""} ${effect === "parallax" ? "[&_[data-parallax-layer]]:[transform:translateX(var(--carousel-parallax-shift))]" : ""}`}
                  style={
                    {
                      transform: transform(index, delta),
                      transformStyle: "preserve-3d",
                      backfaceVisibility: "hidden",
                      opacity:
                        index === active
                          ? 1
                          : effect === "coverflow" || effect === "rotate3d"
                            ? 0.7
                            : effect === "stack" && delta > 0
                              ? 0.55
                              : 0,
                      zIndex: index === active ? 10 : Math.max(0, 5 - Math.abs(delta)),
                      transition: `transform ${speed}ms ease, opacity ${speed}ms ease`,
                      animation:
                        index === active && speed && (effect === "fade" || effect === "scale")
                          ? `design-carousel-${effect} ${speed}ms ease-out`
                          : undefined,
                      "--carousel-parallax-shift": `${-delta * 28}%`,
                    } as CSSProperties
                  }
                >
                  {slide.content}
                </div>
              ))}
            </div>
          </div>
          <CarouselControls
            slides={slides}
            active={active}
            positions={Math.max(1, slides.length)}
            navigation={navigation}
            previous={() => move(-1)}
            next={() => move(1)}
            select={select}
            previousDisabled={slides.length < 2 || (!loop && active === 0)}
            nextDisabled={slides.length < 2 || (!loop && active === slides.length - 1)}
            showArrows={showArrows}
            showDots={showDots && !story}
            autoplay={autoplay}
            paused={playback.paused}
            playing={playback.playing}
            toggle={playback.toggle}
          />
        </>
      )}
    </section>
  );
}

function HeroCarousel({ slides = defaultSlides, className = "", ...props }: CarouselProps = {}) {
  return (
    <StageCarousel
      slides={slides}
      effect="fade"
      autoplay
      loop
      interval={6000}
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

function HeroCarouselPreview() {
  return (
    <CarouselPreviewFrame fullWidth>
      <HeroCarousel />
    </CarouselPreviewFrame>
  );
}

export { HeroCarousel };
export { HeroCarouselPreview as Example };
