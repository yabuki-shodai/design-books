import type { CSSProperties, ReactNode } from "react";

export type TextProps = {
  children?: ReactNode;
  className?: string;
  fontSize?: CSSProperties["fontSize"];
  fontWeight?: CSSProperties["fontWeight"];
  color?: string;
  decorationColor?: string;
  align?: CSSProperties["textAlign"];
  style?: CSSProperties;
};

export function textStyle({ fontSize, fontWeight, color, align, style }: TextProps): CSSProperties {
  return {
    ...(fontSize !== undefined && { fontSize }),
    ...(fontWeight !== undefined && { fontWeight }),
    ...(color !== undefined && { color }),
    ...(align !== undefined && { textAlign: align }),
    ...style,
  };
}

export type HeadingProps = TextProps & { level?: 1 | 2 | 3 | 4 | 5 | 6 };
export const headingClass =
  "min-w-0 text-3xl font-bold leading-snug tracking-tight [overflow-wrap:anywhere] [text-wrap:pretty]";
