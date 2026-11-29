"use client";

import {
  type ReactNode,
  type CSSProperties,
  type ComponentPropsWithoutRef,
  useState,
  useId,
} from "react";

/**
 * 検索キーワード強調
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

function SearchHighlightText({
  text,
  query,
  className = "",
  decorationColor,
  ...props
}: Omit<TextProps, "children"> & {
  text: string;
  query: string;
}) {
  const needle = query.trim().toLocaleLowerCase();
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  const haystack = text.toLocaleLowerCase();
  // Literal matching deliberately avoids constructing a regular expression from input.
  if (needle) {
    let index = haystack.indexOf(needle);
    while (index !== -1) {
      parts.push(
        text.slice(cursor, index),
        <HighlightText key={index} decorationColor={decorationColor}>
          {text.slice(index, index + needle.length)}
        </HighlightText>,
      );
      cursor = index + needle.length;
      index = haystack.indexOf(needle, cursor);
    }
  }
  parts.push(text.slice(cursor));
  return (
    <p
      className={`text-base leading-8 text-slate-700 [line-break:strict] [overflow-wrap:anywhere] ${className}`}
      style={textStyle(props)}
    >
      {parts}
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

function SearchHighlightTextPreview() {
  const [query, setQuery] = useState("余白");
  const id = useId();
  return (
    <TextPreviewFrame>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-700">
        検索キーワード
      </label>
      <input
        id={id}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="mb-5 w-full rounded-md border border-slate-300 px-3 py-2 focus-visible:outline-2 focus-visible:outline-teal-700"
      />
      <SearchHighlightText
        query={query}
        text="余白は、情報を整理するための大切な要素です。文字の周りに余白をつくると、文章を落ち着いて読み進められます。"
      />
    </TextPreviewFrame>
  );
}

export { SearchHighlightText };
export { SearchHighlightTextPreview as Example };
