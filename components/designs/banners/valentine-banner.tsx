"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * バレンタイン
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type BannerBaseProps = {
  title: string;
  description?: string;
  label?: string;
  href?: string;
  ctaLabel?: string;
  className?: string;
};

type SeasonalProps = BannerBaseProps & {
  href: string;
  ctaLabel: string;
  period?: string;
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

function ValentineBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`grid gap-5 overflow-hidden bg-[#f6e5e2] px-5 py-6 text-[#542d31] sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div className="flex items-center gap-4">
        <svg aria-hidden="true" viewBox="0 0 64 64" className="size-14 shrink-0">
          <path d="M32 55 8 32C-3 18 17 3 32 19 47 3 67 18 56 32L32 55Z" fill="#ad4e57" />
          <path
            d="M17 31c4-7 8-9 13-10"
            fill="none"
            stroke="#f8d7d5"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
        <div>
          <p className="text-xs font-semibold text-[#8e4b52]">{period ?? "季節の贈りもの"}</p>
          <h2 className="mt-1 text-xl font-semibold">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6">{description}</p>}
        </div>
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#77383f]" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function ValentineBannerExample() {
  return (
    <ValentineBanner
      {...{
        title: "気持ちを包む、冬のチョコレート",
        description: "店頭で一粒からお選びいただけます。",
        period: "2月14日まで",
        href,
        ctaLabel: "商品を見る",
      }}
    />
  );
}

export { ValentineBanner };
export { ValentineBannerExample as Example };
