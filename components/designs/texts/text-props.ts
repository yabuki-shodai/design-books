"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * text-props.ts
 * React・TypeScript・Tailwind CSS を使用。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 */

type TextProps = {
  children?: ReactNode;
  className?: string;
  fontSize?: CSSProperties["fontSize"];
  fontWeight?: CSSProperties["fontWeight"];
  color?: string;
  decorationColor?: string;
  align?: CSSProperties["textAlign"];
  style?: CSSProperties;
};

function textStyle({ fontSize, fontWeight, color, align, style }: TextProps): CSSProperties {
  return {
    ...(fontSize !== undefined && { fontSize }),
    ...(fontWeight !== undefined && { fontWeight }),
    ...(color !== undefined && { color }),
    ...(align !== undefined && { textAlign: align }),
    ...style,
  };
}

type HeadingProps = TextProps & {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
};

const headingClass =
  "min-w-0 text-3xl font-bold leading-snug tracking-tight [overflow-wrap:anywhere] [text-wrap:pretty]";

export { textStyle };
export type { TextProps };
export type { HeadingProps };
export { headingClass };
