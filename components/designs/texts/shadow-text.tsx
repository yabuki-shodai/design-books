"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * シャドウ文字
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

function ShadowText({
  children,
  className = "",
  decorationColor = "#94a3b8",
  ...props
}: TextProps) {
  return (
    <span
      className={`text-4xl font-extrabold leading-snug text-slate-900 ${className}`}
      style={{ textShadow: `3px 4px 0 ${decorationColor}`, ...textStyle(props) }}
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

function ShadowTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <ShadowText>Make it clear.</ShadowText>
      </div>
    </TextPreviewFrame>
  );
}

export { ShadowText };
export { ShadowTextPreview as Example };
