"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * グラデーション文字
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

function GradientText({
  children,
  className = "",
  colors = ["#1d4ed8", "#7e22ce", "#be185d"],
  ...props
}: TextProps & {
  colors?: [string, string, ...string[]];
}) {
  return (
    <span
      className={`bg-clip-text text-4xl font-extrabold leading-snug text-transparent [-webkit-background-clip:text] ${className}`}
      style={{
        backgroundImage: `linear-gradient(110deg, ${colors.join(", ")})`,
        ...textStyle(props),
      }}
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

function GradientTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <GradientText>彩りのある毎日へ</GradientText>
      </div>
    </TextPreviewFrame>
  );
}

export { GradientText };
export { GradientTextPreview as Example };
