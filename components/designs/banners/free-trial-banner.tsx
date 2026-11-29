"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 無料体験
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

function FreeTrialBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: CampaignProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-4 border border-blue-200 bg-blue-50 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-blue-800">まずは使い心地をお試しください</p>
        <h2 className="mt-1 text-xl font-semibold text-blue-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-blue-900/80">{description}</p>}
        {period && <p className="mt-2 text-xs font-medium text-blue-900">{period}</p>}
      </div>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="border-blue-800 bg-blue-800 text-white hover:bg-blue-900"
      />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function FreeTrialBannerExample() {
  return (
    <FreeTrialBanner
      {...{
        title: "14日間、すべての機能をお試し",
        description: "期間中に自動で課金が始まることはありません。",
        period: "申込はオンラインで約3分",
        href,
        ctaLabel: "無料で試す",
      }}
    />
  );
}

export { FreeTrialBanner };
export { FreeTrialBannerExample as Example };
