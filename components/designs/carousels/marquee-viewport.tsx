"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { carouselIndex } from "./carousel-position";
import { CarouselControls } from "./carousel-controls";
import { useCarouselPlayback } from "./use-carousel-playback";
import type { CarouselProps, CarouselSlide } from "./carousel-types";

export function MarqueeViewport({
  slides,
  initialSlide = 0,
  slidesToShow = 4,
  gap = 24,
  autoplay = true,
  showArrows = true,
  className = "",
  label = "コンテンツ",
  pixelsPerSecond = 32,
}: CarouselProps & { slides: readonly CarouselSlide[]; pixelsPerSecond?: number }) {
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
