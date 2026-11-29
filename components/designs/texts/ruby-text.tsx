"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * ルビ付き文字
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

function RubyText({
  children,
  reading,
  className = "",
  ...props
}: TextProps & {
  reading: string;
}) {
  return (
    <ruby className={`leading-[2.5] ${className}`} style={textStyle(props)}>
      {children}
      <rp>（</rp>
      <rt className="text-[0.5em] font-normal">{reading}</rt>
      <rp>）</rp>
    </ruby>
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

function RubyTextPreview() {
  return (
    <TextPreviewFrame>
      <p className="text-2xl leading-[2.5] text-slate-800">
        <RubyText reading="ことば">言葉</RubyText>を整え、<RubyText reading="ここち">心地</RubyText>
        よく伝える。
      </p>
    </TextPreviewFrame>
  );
}

export { RubyText };
export { RubyTextPreview as Example };
