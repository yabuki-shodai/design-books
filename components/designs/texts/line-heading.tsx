"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * 左右罫線の見出し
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

function LineHeading({
  level = 2,
  children,
  className = "",
  decorationColor = "#cbd5e1",
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={`${headingClass} flex items-center justify-center gap-4 text-center ${className}`}
      style={{ ...textStyle(props) }}
    >
      <>
        <span
          aria-hidden="true"
          className="h-px min-w-4 flex-1"
          style={{ background: decorationColor }}
        />
        <span className="max-w-[80%]">{children}</span>
        <span
          aria-hidden="true"
          className="h-px min-w-4 flex-1"
          style={{ background: decorationColor }}
        />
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

function LineHeadingPreview() {
  return (
    <TextPreviewFrame>
      <LineHeading>よくある質問</LineHeading>
    </TextPreviewFrame>
  );
}

export { LineHeading };
export { LineHeadingPreview as Example };
