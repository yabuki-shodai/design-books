"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * ラベル付き見出し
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

function LabelHeading({
  level = 2,
  children,
  className = "",
  label = "特集",
  decorationColor = "#0f766e",
  ...props
}: HeadingProps & {
  label?: string;
}) {
  const Tag = `h${level}` as const;
  return (
    <Tag className={`${headingClass}  ${className}`} style={{ ...textStyle(props) }}>
      <>
        <span
          className="mr-3 inline-block rounded px-2 py-1 align-middle text-xs font-semibold text-white"
          style={{ background: decorationColor }}
        >
          {label}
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

function LabelHeadingPreview() {
  return (
    <TextPreviewFrame>
      <LabelHeading label="特集">暮らしを整える道具</LabelHeading>
    </TextPreviewFrame>
  );
}

export { LabelHeading };
export { LabelHeadingPreview as Example };
