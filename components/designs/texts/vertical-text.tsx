"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * 縦書きテキスト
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

const VerticalText = ({ children, className = "", ...props }: TextProps = {}) => {
  return (
    <div
      className={`flex min-h-48 max-w-full items-center justify-center overflow-auto rounded-2xl bg-stone-50 px-6 py-4 ${className}`}
    >
      <div className="flex items-start gap-6">
        <p
          className="text-2xl font-medium tracking-[0.18em] text-slate-900"
          style={{ writingMode: "vertical-rl", maxHeight: "24rem", ...textStyle(props) }}
        >
          {children ?? "季節限定の特集ページ"}
        </p>
        {!children && (
          <p className="text-sm leading-7 text-slate-500" style={{ writingMode: "vertical-rl" }}>
            静かな雰囲気を出したい時に使いやすい表現です
          </p>
        )}
      </div>
    </div>
  );
};

function TextPreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 ${wide ? "max-w-5xl px-6 py-12 sm:px-10" : "max-w-2xl p-4 sm:p-6"}`}
    >
      <div className="min-w-0 text-slate-900">{children}</div>
    </div>
  );
}

function VerticalTextPreview() {
  return (
    <TextPreviewFrame>
      <VerticalText />
    </TextPreviewFrame>
  );
}

export { VerticalText };
export { VerticalTextPreview as Example };
