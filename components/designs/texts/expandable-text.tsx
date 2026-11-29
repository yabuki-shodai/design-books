"use client";

import { type ReactNode, type CSSProperties, useState, useId } from "react";

/**
 * 続きを読むテキスト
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

function TextClamp({
  children,
  lines = 3,
  className = "",
  ...props
}: TextProps & {
  lines?: number;
}) {
  return (
    <p
      className={`overflow-hidden text-base leading-8 text-slate-700 [display:-webkit-box] [-webkit-box-orient:vertical] [line-break:strict] [overflow-wrap:anywhere] ${className}`}
      style={{ WebkitLineClamp: Math.max(1, Math.floor(lines)), ...textStyle(props) }}
    >
      {children}
    </p>
  );
}

function ExpandableText({
  children,
  lines = 3,
  className = "",
  ...props
}: TextProps & {
  lines?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  return (
    <div className={`w-full max-w-2xl ${className}`}>
      <div id={id}>
        <TextClamp
          {...props}
          lines={lines}
          style={{
            ...props.style,
            ...(expanded ? { display: "block", WebkitLineClamp: "unset" } : {}),
          }}
        >
          {children}
        </TextClamp>
      </div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(!expanded)}
        className="mt-3 rounded text-sm font-semibold text-teal-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
      >
        {expanded ? "折りたたむ" : "続きを読む"}
      </button>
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

function ExpandableTextPreview() {
  return (
    <TextPreviewFrame>
      <ExpandableText lines={3}>
        読みやすい文章は、読む人の時間を大切にします。文字の大きさだけでなく、行間や余白を整えることで、伝えたい内容が自然と届くようになります。画面の広さに合わせて一行の長さを調整し、意味のまとまりを意識して段落を分けましょう。小さな工夫の積み重ねが、心地よい読書体験につながります。
      </ExpandableText>
    </TextPreviewFrame>
  );
}

export { ExpandableText };
export { ExpandableTextPreview as Example };
