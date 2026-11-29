"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * ドロップキャップ文章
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

function DropCapText({
  children,
  className = "",
  decorationColor = "#0f766e",
  ...props
}: TextProps) {
  return (
    <p
      className={`max-w-2xl text-base leading-8 text-slate-700 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-6xl first-letter:font-semibold first-letter:leading-none first-letter:text-[var(--drop-color)] [line-break:strict] [overflow-wrap:anywhere] ${className}`}
      style={{ "--drop-color": decorationColor, ...textStyle(props) } as React.CSSProperties}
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

function DropCapTextPreview() {
  return (
    <TextPreviewFrame>
      <DropCapText>
        読みやすい文章は、読む人の時間を大切にします。文字の大きさだけでなく、行間や余白を整えることで、伝えたい内容が自然と届くようになります。画面の広さに合わせて一行の長さを調整し、意味のまとまりを意識して段落を分けましょう。小さな工夫の積み重ねが、心地よい読書体験につながります。
      </DropCapText>
    </TextPreviewFrame>
  );
}

export { DropCapText };
export { DropCapTextPreview as Example };
