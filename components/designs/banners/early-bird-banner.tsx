"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 早期申込特典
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

function EarlyBirdBanner({
  title,
  description,
  amount = "早割価格",
  period,
  href,
  ctaLabel,
  className = "",
}: CampaignProps) {
  return (
    <BannerFrame
      className={`relative grid gap-4 overflow-hidden bg-indigo-950 px-5 py-6 text-white sm:grid-cols-[1fr_auto_auto] sm:items-center ${className}`}
    >
      <div className="absolute inset-y-0 left-0 w-2 bg-cyan-400" aria-hidden="true" />
      <div className="pl-3">
        <p className="text-xs font-semibold text-cyan-200">早期お申し込み特典</p>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-indigo-100">{description}</p>}
      </div>
      <p className="text-lg font-bold text-cyan-100">
        {amount}
        {period && <span className="mt-1 block text-xs font-normal">{period}まで</span>}
      </p>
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

function EarlyBirdBannerExample() {
  return (
    <EarlyBirdBanner
      {...{
        title: "講座の早期お申し込みで受講料を割引",
        description: "定員になり次第、受付を終了します。",
        amount: "受講料 10%引き",
        period: "8月20日",
        href,
        ctaLabel: "講座を選ぶ",
      }}
    />
  );
}

export { EarlyBirdBanner };
export { EarlyBirdBannerExample as Example };
