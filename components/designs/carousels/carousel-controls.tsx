"use client";

import { type ReactNode } from "react";
import { ChevronUp, ChevronLeft, ChevronDown, ChevronRight, Play, Pause } from "lucide-react";
import Image from "next/image";

/**
 * carousel-controls.tsx
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 部品・型・サンプルデータはこのファイル内に同梱。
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

export { CarouselControls };
