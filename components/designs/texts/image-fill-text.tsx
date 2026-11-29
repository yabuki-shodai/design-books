"use client";

import { type ReactNode, type CSSProperties } from "react";

/**
 * 画像入り文字
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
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

function ImageFillText({
  children,
  className = "",
  image = "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/images/backgrounds/images.jpeg",
  ...props
}: TextProps & {
  image?: string;
}) {
  return (
    <span
      className={`inline-block bg-slate-800 bg-cover bg-center bg-clip-text text-6xl font-black leading-tight text-transparent [-webkit-background-clip:text] ${className}`}
      style={{
        backgroundImage: `linear-gradient(#0f172a40, #0f172a40), url("${image}")`,
        ...textStyle(props),
      }}
    >
      {children}
    </span>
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

function ImageFillTextPreview() {
  return (
    <TextPreviewFrame>
      <ImageFillText>自然と、暮らす。</ImageFillText>
    </TextPreviewFrame>
  );
}

export { ImageFillText };
export { ImageFillTextPreview as Example };
