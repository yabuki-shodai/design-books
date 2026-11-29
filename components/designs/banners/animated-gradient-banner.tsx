"use client";

import { type ReactNode, type ComponentProps } from "react";
import styles from "./animated-gradient-banner.module.css";

/**
 * 動くグラデーション
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: animated-gradient-banner.module.css を同じ階層に配置。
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

function AnimatedGradientBanner({
  title,
  description,
  href,
  ctaLabel,
  className = "",
}: DynamicProps) {
  return (
    <BannerFrame
      className={`${styles.animatedGradient} flex flex-col gap-4 bg-[linear-gradient(110deg,#155e75,#0f766e,#355d42)] px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-white/85">{description}</p>}
      </div>
      {href && ctaLabel && (
        <BannerAction
          href={href}
          label={ctaLabel}
          className="border-white text-white hover:bg-white/10"
        />
      )}
    </BannerFrame>
  );
}

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

const href = "/categories/banner";

function AnimatedGradientBannerExample() {
  return (
    <AnimatedGradientBanner
      {...{
        title: "オンライン相談のご予約",
        description: "ご都合のよい時間を選んでご相談ください。",
        href,
        ctaLabel: "予約枠を見る",
      }}
    />
  );
}

export { AnimatedGradientBanner };
export { AnimatedGradientBannerExample as Example };
