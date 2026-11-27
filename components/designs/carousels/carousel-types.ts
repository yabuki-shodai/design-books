import type { ReactNode } from "react";

export type CarouselSlide = {
  id: string;
  label: string;
  content: ReactNode;
  thumbnail?: { src: string; alt: string };
  thumbnailContent?: ReactNode;
};
export type CarouselProps = {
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
export type CarouselNavigation =
  "arrows" | "dots" | "progress" | "pagination" | "thumbnails" | "none";
