"use client";

import { type ReactNode, type CSSProperties, type ComponentPropsWithoutRef } from "react";

/**
 * マーカー文字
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

type TextMarkerProps = ComponentPropsWithoutRef<"mark"> & {
  color?: string;
  variant?: "full" | "half";
};

function TextMarker({ color = "#d6ebf7", variant = "half", style, ...props }: TextMarkerProps) {
  return (
    <mark
      data-slot="text-marker"
      data-variant={variant}
      className="rounded-[3px] bg-transparent px-[0.3em] pt-[0.1em] text-inherit [box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
      style={{
        ...(variant === "full"
          ? { backgroundColor: color }
          : { boxShadow: `inset 0 -0.45em 0 ${color}` }),
        ...style,
      }}
      {...props}
    />
  );
}

function textStyle({ fontSize, fontWeight, color, align, style }: TextProps): CSSProperties {
  return {
    ...(fontSize !== undefined && { fontSize }),
    ...(fontWeight !== undefined && { fontWeight }),
    ...(color !== undefined && { color }),
    ...(align !== undefined && { textAlign: align }),
    ...style,
  };
}

function HighlightText({
  children,
  className = "",
  decorationColor = "#fde68a",
  ...props
}: TextProps) {
  return (
    <TextMarker
      color={decorationColor}
      className={`rounded-sm px-1 text-inherit [box-decoration-break:clone] ${className}`}
      style={textStyle(props)}
    >
      {children}
    </TextMarker>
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

function HighlightTextPreview() {
  return (
    <TextPreviewFrame>
      <div className="py-6 [overflow-wrap:anywhere]">
        <HighlightText>ふとした気づきを、残そう。</HighlightText>
      </div>
    </TextPreviewFrame>
  );
}

export { HighlightText };
export { HighlightTextPreview as Example };
