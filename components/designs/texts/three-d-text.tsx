"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * 立体文字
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

function ThreeDText({
  children,
  className = "",
  decorationColor = "#64748b",
  ...props
}: TextProps) {
  return (
    <span
      className={`text-5xl font-black leading-snug text-slate-800 ${className}`}
      style={{
        textShadow: `1px 1px 0 ${decorationColor}, 2px 2px 0 ${decorationColor}, 3px 3px 0 ${decorationColor}, 4px 4px 0 ${decorationColor}, 5px 7px 8px #0f172a30`,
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

function ThreeDTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <ThreeDText>CREATE</ThreeDText>
      </div>
    </TextPreviewFrame>
  );
}

export { ThreeDText };
export { ThreeDTextPreview as Example };
