"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * 罫線付き引用文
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

function textStyle({ fontSize, fontWeight, color, align, style }: TextProps): CSSProperties {
  return {
    ...(fontSize !== undefined && { fontSize }),
    ...(fontWeight !== undefined && { fontWeight }),
    ...(color !== undefined && { color }),
    ...(align !== undefined && { textAlign: align }),
    ...style,
  };
}

function BlockquoteText({
  children,
  cite,
  className = "",
  decorationColor = "#0f766e",
  ...props
}: TextProps & {
  cite?: string;
}) {
  return (
    <blockquote
      cite={cite}
      className={`max-w-2xl border-l-4 pl-5 text-base leading-8 text-slate-700 [line-break:strict] [overflow-wrap:anywhere] ${className}`}
      style={{ borderColor: decorationColor, ...textStyle(props) }}
    >
      {children}
    </blockquote>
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

function BlockquoteTextPreview() {
  return (
    <TextPreviewFrame>
      <BlockquoteText>
        伝えるために整える。余白や行間も、ことばと同じように、読む人への配慮になります。
      </BlockquoteText>
    </TextPreviewFrame>
  );
}

export { BlockquoteText };
export { BlockquoteTextPreview as Example };
