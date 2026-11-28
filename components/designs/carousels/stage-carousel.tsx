"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { carouselIndex } from "./carousel-position";
import { CarouselControls } from "./carousel-controls";
import { useCarouselPlayback } from "./use-carousel-playback";
import type { CarouselNavigation, CarouselProps, CarouselSlide } from "./carousel-types";

export type CarouselEffect = "fade" | "coverflow" | "rotate3d" | "scale" | "stack" | "parallax";

export function StageCarousel({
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
