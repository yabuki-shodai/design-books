"use client";

import {
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { carouselIndex } from "./carousel-position";
import { CarouselControls } from "./carousel-controls";
import { useCarouselPlayback } from "./use-carousel-playback";
import type { CarouselNavigation, CarouselProps, CarouselSlide } from "./carousel-types";

type Layout = "single" | "multi" | "centered" | "peek" | "full" | "vertical" | "cards";

export function ScrollCarousel({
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
