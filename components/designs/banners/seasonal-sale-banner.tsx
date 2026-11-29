"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 季節限定セール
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

function SeasonalSaleBanner({
  title,
  description,
  amount = "春の衣替え",
  period,
  href,
  ctaLabel,
  className = "",
}: CampaignProps) {
  return (
    <BannerFrame
      className={`relative flex flex-col gap-4 overflow-hidden bg-[#f4eadb] px-6 py-7 text-[#493a2b] sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div
        className="absolute -right-8 -top-10 size-40 rounded-full border border-[#c77b50]/35"
        aria-hidden="true"
      />
      <div className="relative">
        <p className="text-xs font-medium text-[#8d5438]">季節のおすすめ</p>
        <h2 className="mt-1 text-2xl font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6">{description}</p>}
      </div>
      <div className="relative flex items-center gap-4">
        <p className="text-right text-sm font-semibold">
          {amount}
          {period && <span className="mt-1 block text-xs font-normal">{period}</span>}
        </p>
        <BannerAction href={href} label={ctaLabel} className="border-[#493a2b]" />
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function SeasonalSaleBannerExample() {
  return (
    <SeasonalSaleBanner
      {...{
        title: "衣替えの季節に、リネンを新しく",
        description: "寝具とカーテンの春夏コレクションを揃えました。",
        amount: "季節の特集",
        period: "6月30日まで",
        href,
        ctaLabel: "特集を見る",
      }}
    />
  );
}

export { SeasonalSaleBanner };
export { SeasonalSaleBannerExample as Example };
