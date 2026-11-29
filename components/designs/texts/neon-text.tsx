"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * ネオン文字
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

function NeonText({ children, className = "", decorationColor = "#0e7490", ...props }: TextProps) {
  return (
    <span
      className={`text-4xl font-semibold leading-snug text-slate-950 ${className}`}
      style={{
        textShadow: `0 0 2px #fff, 0 0 10px ${decorationColor}, 0 0 24px ${decorationColor}80`,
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

function NeonTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <NeonText>OPEN LATE</NeonText>
      </div>
    </TextPreviewFrame>
  );
}

export { NeonText };
export { NeonTextPreview as Example };
