"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * 文章内コード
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

function InlineCodeText({ children, className = "", ...props }: TextProps) {
  return (
    <code
      className={`rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[0.88em] text-rose-800 [overflow-wrap:anywhere] ${className}`}
      style={{ ...textStyle(props) }}
    >
      {children}
    </code>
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

function InlineCodeTextPreview() {
  return (
    <TextPreviewFrame>
      <p className="text-base leading-9 text-slate-700">
        開発サーバーは <InlineCodeText>pnpm dev</InlineCodeText> で起動できます。準備ができたら{" "}
        <InlineCodeText>localhost:3000</InlineCodeText> を開いてください。
      </p>
    </TextPreviewFrame>
  );
}

export { InlineCodeText };
export { InlineCodeTextPreview as Example };
