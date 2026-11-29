"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * ポイント還元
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

type CampaignProps = BannerBaseProps & {
  amount?: string;
  previousAmount?: string;
  period?: string;
  couponCode?: string;
  href: string;
  ctaLabel: string;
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

function PointRewardBanner({
  title,
  description,
  amount = "5倍",
  period,
  href,
  ctaLabel,
  className = "",
}: CampaignProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border-y-4 border-amber-500 bg-yellow-100 px-5 py-5 text-yellow-950 sm:grid-cols-[1fr_auto_auto] sm:items-center ${className}`}
    >
      <div>
        <p className="text-xs font-semibold">会員さま限定</p>
        <h2 className="mt-1 text-lg font-bold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6">{description}</p>}
      </div>
      <div className="text-right">
        <span className="text-3xl font-black">{amount}</span>
        <span className="ml-1 text-sm font-bold">ポイント</span>
        {period && <p className="text-xs">{period}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-yellow-900 text-yellow-950" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function PointRewardBannerExample() {
  return (
    <PointRewardBanner
      {...{
        title: "会員ランクに応じてポイントを還元",
        description: "対象商品を購入すると通常のポイントに加算されます。",
        amount: "5倍",
        period: "6月30日まで",
        href,
        ctaLabel: "対象商品",
      }}
    />
  );
}

export { PointRewardBanner };
export { PointRewardBannerExample as Example };
