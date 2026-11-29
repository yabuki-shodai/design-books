"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 割引率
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

function DiscountBanner({
  title,
  description,
  amount = "30%",
  previousAmount = "通常価格",
  href,
  ctaLabel,
  className = "",
}: CampaignProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border border-red-200 bg-red-50 p-5 text-red-950 sm:grid-cols-[1fr_auto_auto] sm:items-center ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-red-700">期間限定価格</p>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-red-900/80">{description}</p>}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-black tabular-nums">{amount}</span>
        <span className="text-sm font-bold">OFF</span>
        <del className="ml-2 text-xs text-red-900/70">{previousAmount}</del>
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-red-800 text-red-900" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function DiscountBannerExample() {
  return (
    <DiscountBanner
      {...{
        title: "定期便の初回お届け",
        description: "対象コースを初めてご利用の方が対象です。",
        amount: "30%",
        previousAmount: "通常 4,200円",
        href,
        ctaLabel: "コースを選ぶ",
      }}
    />
  );
}

export { DiscountBanner };
export { DiscountBannerExample as Example };
