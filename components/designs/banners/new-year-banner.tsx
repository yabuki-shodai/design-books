"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 正月・初売り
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

type SeasonalProps = BannerBaseProps & {
  href: string;
  ctaLabel: string;
  period?: string;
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

function NewYearBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative grid min-h-44 overflow-hidden border-y border-[#b99b61] bg-[#f7f1e5] px-5 py-6 text-[#382d1c] sm:grid-cols-[1fr_auto] sm:items-center sm:px-9 ${className}`}
    >
      <div
        className="absolute -right-7 -top-10 size-40 rounded-full bg-[#b53d32]"
        aria-hidden="true"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 140 90"
        className="absolute right-8 top-8 hidden h-20 w-32 sm:block"
      >
        <path d="M8 76 70 10l62 66H8Z" fill="#f7f1e5" />
        <path d="m50 31 20-21 20 21-12-4-8 6-8-6-12 4Z" fill="#b53d32" />
      </svg>
      <div className="relative">
        <p className="text-xs font-semibold text-[#906d35]">{period ?? "新春のごあいさつ"}</p>
        <h2 className="mt-2 font-serif text-2xl font-medium">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-[#66583f]">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="relative w-fit border-[#70542d]" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function NewYearBannerExample() {
  return (
    <NewYearBanner
      {...{
        title: "新しい一年の始まりに",
        description: "初売りは1月2日午前10時から。福袋は数量限定です。",
        period: "新春初売り",
        href,
        ctaLabel: "初売りを見る",
      }}
    />
  );
}

export { NewYearBanner };
export { NewYearBannerExample as Example };
