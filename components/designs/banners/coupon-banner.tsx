"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * クーポン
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

function CouponBanner({
  title,
  description,
  couponCode = "SPRING15",
  period,
  href,
  ctaLabel,
  className = "",
}: CampaignProps) {
  return (
    <BannerFrame
      className={`relative flex flex-col gap-5 overflow-hidden border border-amber-300 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div
        className="absolute -left-4 top-1/2 size-8 -translate-y-1/2 rounded-full bg-white"
        aria-hidden="true"
      />
      <div>
        <p className="text-xs font-semibold text-amber-800">クーポンコード</p>
        <h2 className="mt-1 text-lg font-semibold text-amber-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-amber-900/80">{description}</p>}
      </div>
      <div className="flex items-center gap-4">
        <code className="border border-dashed border-amber-700 bg-white px-4 py-2 font-mono text-base font-bold tracking-wider text-amber-950">
          {couponCode}
        </code>
        <div className="text-xs text-amber-900">{period}</div>
        <BannerAction href={href} label={ctaLabel} className="border-amber-800 text-amber-950" />
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function CouponBannerExample() {
  return (
    <CouponBanner
      {...{
        title: "対象商品のお買い物に使えます",
        description: "ご注文手続きでコードを入力してください。",
        couponCode: "KURASHI15",
        period: "7月15日まで",
        href,
        ctaLabel: "対象商品",
      }}
    />
  );
}

export { CouponBanner };
export { CouponBannerExample as Example };
