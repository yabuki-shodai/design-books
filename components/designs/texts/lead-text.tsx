"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * リード文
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

function LeadText({ children, className = "", ...props }: TextProps) {
  return (
    <p
      className={`max-w-2xl text-xl leading-[1.9] font-medium tracking-wide text-slate-700 [line-break:strict] [overflow-wrap:anywhere] ${className}`}
      style={{ ...textStyle(props) }}
    >
      {children}
    </p>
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

function LeadTextPreview() {
  return (
    <TextPreviewFrame>
      <LeadText>
        日々の暮らしに、少しの余白を。使うほどに心地よさを感じる道具と、その背景にある物語をご紹介します。
      </LeadText>
    </TextPreviewFrame>
  );
}

export { LeadText };
export { LeadTextPreview as Example };
