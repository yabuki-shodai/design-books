"use client";

import { type ReactNode, type ComponentProps } from "react";
import styles from "./parallax-banner.module.css";

/**
 * 背景視差
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: parallax-banner.module.css を同じ階層に配置。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

type BannerBaseProps = {
  title: string;
  description?: string;
  label?: string;
  href?: string;
  ctaLabel?: string;
  className?: string;
};

type DynamicProps = BannerBaseProps & {
  href?: string;
  ctaLabel?: string;
  className?: string;
};

function BannerFrame({
  children,
  className = "",
  ...sectionProps
}: {
  children: ReactNode;
} & Omit<ComponentProps<"section">, "children" | "className"> & {
    className?: string;
  }) {
  return (
    <section {...sectionProps} className={`w-full ${className}`}>
      {children}
    </section>
  );
}

type BannerActionProps = {
  href: string;
  label: string;
  className?: string;
};

function BannerAction({ href, label, className = "" }: BannerActionProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 border border-current px-4 py-2 text-sm font-medium transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${className}`}
    >
      {label}
      <span aria-hidden="true">→</span>
    </a>
  );
}

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function ParallaxBanner({
  title,
  description,
  href,
  ctaLabel,
  imageSrc = "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/architecture.jpg",
  className = "",
}: DynamicProps & {
  imageSrc?: string;
}) {
  return (
    <BannerFrame
      className={`${styles.parallax} relative isolate flex min-h-64 items-center overflow-hidden bg-neutral-900 bg-cover bg-center px-5 py-8 text-white sm:px-10 ${className}`}
      style={{
        backgroundImage: `linear-gradient(90deg, rgb(0 0 0 / .72), rgb(0 0 0 / .16)), url("${imageSrc}")`,
      }}
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-white/85">街と暮らす、これから。</p>
        <h2 className="mt-2 text-2xl font-semibold">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-white/90">{description}</p>}
        {href && ctaLabel && (
          <BannerAction
            href={href}
            label={ctaLabel}
            className="mt-5 border-white text-white hover:bg-white/10"
          />
        )}
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

function ParallaxBannerExample() {
  return (
    <ParallaxBanner
      {...{
        title: "街並みと調和する住まい",
        description: "敷地と周辺環境に合わせた設計をご提案します。",
        imageSrc:
          "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/architecture.jpg",
        href,
        ctaLabel: "施工事例を見る",
      }}
    />
  );
}

export { ParallaxBanner };
export { ParallaxBannerExample as Example };
