"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * 文字入り区切り線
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

function TextDivider({
  children,
  className = "",
  decorationColor = "#cbd5e1",
  ...props
}: TextProps) {
  return (
    <div
      className={`flex w-full items-center gap-4 text-sm text-slate-600 ${className}`}
      style={textStyle(props)}
    >
      <span
        aria-hidden="true"
        className="h-px min-w-4 flex-1"
        style={{ background: decorationColor }}
      />
      <span className="max-w-[75%] text-center [overflow-wrap:anywhere]">{children}</span>
      <span
        aria-hidden="true"
        className="h-px min-w-4 flex-1"
        style={{ background: decorationColor }}
      />
    </div>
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

function TextDividerPreview() {
  return (
    <TextPreviewFrame>
      <TextDivider>またはメールで続ける</TextDivider>
    </TextPreviewFrame>
  );
}

export { TextDivider };
export { TextDividerPreview as Example };
