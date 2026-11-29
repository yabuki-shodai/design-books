"use client";

import { type ReactNode } from "react";

/**
 * background-overlay.tsx
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

type BackgroundProps = {
  children?: ReactNode;
};

const BackgroundOverlay = ({ children }: BackgroundProps) => {
  if (!children) {
    return null;
  }
  return <div className="absolute inset-0 z-10 p-6">{children}</div>;
};

export type { BackgroundProps };
export { BackgroundOverlay };
