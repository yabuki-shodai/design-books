"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 期間限定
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

function LimitedTimeBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: CampaignProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border-l-[6px] border-orange-500 bg-orange-50 px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center ${className}`}
    >
      <div>
        <p className="text-xs font-bold text-orange-800">受付期間　{period}</p>
        <h2 className="mt-1 text-lg font-semibold text-neutral-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-700">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-orange-800 text-orange-950" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function LimitedTimeBannerExample() {
  return (
    <LimitedTimeBanner
      {...{
        title: "夏の体験レッスンを受付中",
        description: "初回は道具をお貸しします。運動できる服装でお越しください。",
        period: "7月1日〜8月31日",
        href,
        ctaLabel: "日程を選ぶ",
      }}
    />
  );
}

export { LimitedTimeBanner };
export { LimitedTimeBannerExample as Example };
