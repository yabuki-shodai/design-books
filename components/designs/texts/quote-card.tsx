"use client";

import { type ReactNode, type CSSProperties } from "react";
import { Quote } from "lucide-react";

/**
 * カード型引用文
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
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

function BlockquoteText({
  children,
  cite,
  className = "",
  decorationColor = "#0f766e",
  ...props
}: TextProps & {
  cite?: string;
}) {
  return (
    <blockquote
      cite={cite}
      className={`max-w-2xl border-l-4 pl-5 text-base leading-8 text-slate-700 [line-break:strict] [overflow-wrap:anywhere] ${className}`}
      style={{ borderColor: decorationColor, ...textStyle(props) }}
    >
      {children}
    </blockquote>
  );
}

function QuoteCard({
  children,
  author,
  cite,
  className = "",
  ...props
}: TextProps & {
  author?: string;
  cite?: string;
}) {
  return (
    <figure
      className={`max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
      style={textStyle(props)}
    >
      <Quote aria-hidden="true" className="mb-4 size-7 text-teal-700" />
      <BlockquoteText cite={cite} className="border-0 pl-0">
        {children}
      </BlockquoteText>
      {author && <figcaption className="mt-5 text-sm text-slate-500">— {author}</figcaption>}
    </figure>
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

function QuoteCardPreview() {
  return (
    <TextPreviewFrame>
      <QuoteCard author="編集チーム">
        よい文章は、読む人に次の一歩をそっと手渡してくれる。
      </QuoteCard>
    </TextPreviewFrame>
  );
}

export { QuoteCard };
export { QuoteCardPreview as Example };
