"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 友だち紹介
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

function ReferralBanner({
  title,
  description,
  amount = "紹介した方にも、された方にも。",
  href,
  ctaLabel,
  className = "",
}: CampaignProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-4 bg-emerald-800 px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div className="min-w-0">
        <p className="text-xs font-semibold text-emerald-200">友だち紹介キャンペーン</p>
        <h2 className="mt-1 text-xl font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-white/85">{description}</p>}
      </div>
      <div className="text-sm font-medium text-emerald-100 sm:max-w-56">{amount}</div>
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

function ReferralBannerExample() {
  return (
    <ReferralBanner
      {...{
        title: "紹介した方とお友だちに特典を進呈",
        description: "専用リンクから登録すると、それぞれにポイントが付与されます。",
        amount: "各500ポイント",
        href,
        ctaLabel: "紹介方法を見る",
      }}
    />
  );
}

export { ReferralBanner };
export { ReferralBannerExample as Example };
