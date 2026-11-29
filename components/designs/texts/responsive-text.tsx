"use client";

import { type ReactNode, type CSSProperties, useState, useId } from "react";

/**
 * レスポンシブ文字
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

function ResponsiveText({
  children,
  className = "",
  minSize = "1.5rem",
  maxSize = "5rem",
  ...props
}: TextProps & {
  minSize?: string;
  maxSize?: string;
}) {
  return (
    <div className="w-full min-w-0 [container-type:inline-size]">
      <p
        className={`font-bold leading-snug tracking-tight [overflow-wrap:anywhere] [text-wrap:balance] ${className}`}
        style={{ fontSize: `clamp(${minSize}, 9cqi, ${maxSize})`, ...textStyle(props) }}
      >
        {children}
      </p>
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

function ResponsiveTextPreview() {
  const [width, setWidth] = useState(100);
  const id = useId();
  return (
    <TextPreviewFrame wide>
      <label
        htmlFor={id}
        className="mb-3 flex items-center justify-between gap-3 text-sm text-slate-700"
      >
        プレビューの横幅<output htmlFor={id}>{width}%</output>
      </label>
      <input
        id={id}
        type="range"
        min="35"
        max="100"
        value={width}
        onChange={(event) => setWidth(Number(event.target.value))}
        className="mb-6 w-full accent-teal-700"
      />
      <div
        className="rounded-lg border border-dashed border-slate-300 p-4"
        style={{ width: `${width}%` }}
      >
        <ResponsiveText>
          余白から、
          <br />
          伝わるデザイン。
        </ResponsiveText>
      </div>
    </TextPreviewFrame>
  );
}

export { ResponsiveText };
export { ResponsiveTextPreview as Example };
