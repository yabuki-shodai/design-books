"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * 装飾アンダーライン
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

function UnderlineText({
  children,
  className = "",
  decorationColor = "#b45309",
  ...props
}: TextProps) {
  return (
    <span
      className={`text-3xl font-semibold leading-relaxed underline decoration-wavy decoration-2 underline-offset-8 ${className}`}
      style={{ textDecorationColor: decorationColor, ...textStyle(props) }}
    >
      {children}
    </span>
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

function UnderlineTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <UnderlineText>大切なことば</UnderlineText>
      </div>
    </TextPreviewFrame>
  );
}

export { UnderlineText };
export { UnderlineTextPreview as Example };
