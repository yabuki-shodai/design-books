"use client";

import { type ReactNode, type CSSProperties, useId } from "react";

/**
 * 注釈付き文章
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

function FootnoteText({
  children,
  note,
  number = 1,
  className = "",
  ...props
}: TextProps & {
  note: string;
  number?: number;
}) {
  const id = useId();
  return (
    <div className={`max-w-2xl text-slate-700 ${className}`} style={textStyle(props)}>
      <p className="text-base leading-8 [overflow-wrap:anywhere]">
        {children}
        <sup>
          <a
            id={`${id}-ref`}
            href={`#${id}-note`}
            aria-label={`注釈${number}`}
            className="ml-1 text-blue-700 underline underline-offset-2 focus-visible:outline-2"
          >
            [{number}]
          </a>
        </sup>
      </p>
      <aside
        id={`${id}-note`}
        aria-label={`注釈${number}`}
        className="mt-5 border-t border-slate-200 pt-3 text-sm leading-6"
      >
        <a
          href={`#${id}-ref`}
          aria-label={`注釈${number}の本文に戻る`}
          className="mr-2 text-blue-700 underline focus-visible:outline-2"
        >
          {number}.
        </a>
        {note}
      </aside>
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

function FootnoteTextPreview() {
  return (
    <TextPreviewFrame>
      <FootnoteText note="読みやすい行の長さは、文字の大きさや書体、読む環境によって変わります。">
        本文は一行が長くなりすぎないように整えると、次の行へ視線を移しやすくなります。
      </FootnoteText>
    </TextPreviewFrame>
  );
}

export { FootnoteText };
export { FootnoteTextPreview as Example };
