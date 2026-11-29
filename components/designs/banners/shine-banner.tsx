"use client";

import { type ReactNode, type ComponentProps } from "react";
import styles from "./shine-banner.module.css";

/**
 * 光沢演出
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: shine-banner.module.css を同じ階層に配置。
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

function ShineBanner({ title, description, href, ctaLabel, className = "" }: DynamicProps) {
  return (
    <BannerFrame
      className={`${styles.shine} bg-[#234e3d] px-5 py-6 text-white sm:px-8 ${className}`}
    >
      <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
      </div>
    </BannerFrame>
  );
}

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

const href = "/categories/banner";

function ShineBannerExample() {
  return (
    <ShineBanner
      {...{
        title: "夏のギフト包装を承ります",
        description: "一部商品はのし紙の種類もお選びいただけます。",
        href,
        ctaLabel: "ギフトを見る",
      }}
    />
  );
}

export { ShineBanner };
export { ShineBannerExample as Example };
