"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * 複数段組み文章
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

function MultiColumnText({
  children,
  className = "",
  columnWidth = "17rem",
  ...props
}: TextProps & {
  columnWidth?: string;
}) {
  return (
    <div
      className={`w-full gap-8 text-base leading-8 text-slate-700 [column-rule:1px_solid_#e2e8f0] [line-break:strict] [overflow-wrap:anywhere] [&>p]:mb-5 ${className}`}
      style={{ columns: columnWidth, ...textStyle(props) }}
    >
      {children}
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

function MultiColumnTextPreview() {
  return (
    <TextPreviewFrame wide>
      <MultiColumnText>
        <p>
          読みやすい文章は、読む人の時間を大切にします。文字の大きさだけでなく、行間や余白を整えることで、伝えたい内容が自然と届くようになります。画面の広さに合わせて一行の長さを調整し、意味のまとまりを意識して段落を分けましょう。小さな工夫の積み重ねが、心地よい読書体験につながります。
        </p>
        <p>
          段組みは、読みものやインタビューなど、まとまった内容を見渡したいときに役立ちます。段の間に適度な余白を取り、視線が迷わないように整えます。
        </p>
        <p>
          スマートフォンのような小さな画面では、一段にまとめることで無理なく読み進められます。どの画面でも文章の流れが途切れないことを大切にしましょう。
        </p>
      </MultiColumnText>
    </TextPreviewFrame>
  );
}

export { MultiColumnText };
export { MultiColumnTextPreview as Example };
