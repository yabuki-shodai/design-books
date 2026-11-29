"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * 番号付き見出し
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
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

type HeadingProps = TextProps & {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
};

const headingClass =
  "min-w-0 text-3xl font-bold leading-snug tracking-tight [overflow-wrap:anywhere] [text-wrap:pretty]";

function textStyle({ fontSize, fontWeight, color, align, style }: TextProps): CSSProperties {
  return {
    ...(fontSize !== undefined && { fontSize }),
    ...(fontWeight !== undefined && { fontWeight }),
    ...(color !== undefined && { color }),
    ...(align !== undefined && { textAlign: align }),
    ...style,
  };
}

function NumberedHeading({
  level = 2,
  children,
  className = "",
  number = "01",
  decorationColor = "#0f766e",
  ...props
}: HeadingProps & {
  number?: string;
}) {
  const Tag = `h${level}` as const;
  return (
    <Tag className={`${headingClass}  ${className}`} style={{ ...textStyle(props) }}>
      <>
        <span
          className="mr-4 inline-block font-mono text-lg tabular-nums"
          style={{ color: decorationColor }}
        >
          {number}
          <span className="sr-only">章：</span>
        </span>
        {children}
      </>
    </Tag>
  );
}

function TextPreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 ${wide ? "max-w-5xl px-6 py-12 sm:px-10" : "max-w-2xl p-4 sm:p-6"}`}
    >
      <div className="min-w-0 text-slate-900">{children}</div>
    </div>
  );
}

function NumberedHeadingPreview() {
  return (
    <TextPreviewFrame>
      <NumberedHeading number="02">アイデアをかたちに</NumberedHeading>
    </TextPreviewFrame>
  );
}

export { NumberedHeading };
export { NumberedHeadingPreview as Example };
