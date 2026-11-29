"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * image-props.ts
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

type MotionProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  easing?: string;
  distance?: number;
  scale?: number;
  threshold?: number;
  once?: boolean;
  repeat?: boolean;
  disabled?: boolean;
  staggerDelay?: number;
  style?: CSSProperties;
};

type ImageAnimationProps = Omit<MotionProps, "children"> & {
  src: string;
  alt: string;
};

export type { ImageAnimationProps };
