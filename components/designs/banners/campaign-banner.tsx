"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 期間限定セール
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

function SaleBanner({
  title,
  description,
  amount = "20% OFF",
  period,
  href,
  ctaLabel,
  className = "",
}: CampaignProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-4 bg-rose-700 px-5 py-5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div className="flex items-center gap-5">
        <span className="text-3xl font-black leading-none sm:text-4xl">{amount}</span>
        <div>
          <h2 className="text-lg font-bold sm:text-xl">{title}</h2>
          {description && <p className="mt-1 text-sm text-white/85">{description}</p>}
          {period && <p className="mt-2 text-xs font-medium">{period}</p>}
        </div>
      </div>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="border-white text-white hover:bg-white/10"
      />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function CampaignBannerExample() {
  return (
    <SaleBanner
      {...{
        title: "季節の寝具をお得に",
        description: "対象の掛け布団とカバーを期間限定価格でご紹介。",
        amount: "20% OFF",
        period: "6月30日まで",
        href,
        ctaLabel: "対象商品を見る",
      }}
    />
  );
}

export { SaleBanner };
export { CampaignBannerExample as Example };
export { SaleBanner as CampaignBanner };
