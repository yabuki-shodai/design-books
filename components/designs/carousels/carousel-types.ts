"use client";

import { type ReactNode } from "react";

/**
 * carousel-types.ts
 * React・TypeScript・Tailwind CSS を使用。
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

type CarouselNavigation = "arrows" | "dots" | "progress" | "pagination" | "thumbnails" | "none";

export type { CarouselSlide };
export type { CarouselProps };
export type { CarouselNavigation };
