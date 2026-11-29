"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 送料無料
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

function FreeShippingBanner({
  title,
  description,
  amount = "5,000円以上",
  href,
  ctaLabel,
  className = "",
}: CampaignProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-4 border border-sky-200 bg-sky-50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center border-2 border-sky-700 text-sky-800"
        >
          <span className="text-xl">〒</span>
        </div>
        <div>
          <p className="text-xs font-semibold text-sky-800">期間中のお届けが</p>
          <h2 className="text-xl font-bold text-sky-950">{title}</h2>
          {description && <p className="mt-1 text-sm text-sky-900/80">{description}</p>}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold text-sky-900">{amount}から</span>
        <BannerAction href={href} label={ctaLabel} className="border-sky-800 text-sky-950" />
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function FreeShippingBannerExample() {
  return (
    <FreeShippingBanner
      {...{
        title: "期間中は送料を当店で負担します",
        description: "一部の大型商品と離島を除きます。",
        amount: "税込",
        href,
        ctaLabel: "配送条件",
      }}
    />
  );
}

export { FreeShippingBanner };
export { FreeShippingBannerExample as Example };
