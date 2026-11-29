"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * ブラックフライデー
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

function BlackFridayBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`grid gap-5 border-2 border-black bg-black px-5 py-6 text-white sm:grid-cols-[1fr_auto_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-bold tracking-wide text-[#f2cb69]">BLACK FRIDAY　{period}</p>
        <h2 className="mt-1 text-xl font-black">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-300">{description}</p>}
      </div>
      <p className="text-4xl font-black leading-none text-[#f2cb69]">
        特別
        <br className="hidden sm:block" />
        <span className="text-base font-bold">価格</span>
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

function BlackFridayBannerExample() {
  return (
    <BlackFridayBanner
      {...{
        title: "対象の生活家電を特別価格で",
        description: "在庫限りのため、商品ごとに終了時期が異なります。",
        period: "11月27日〜29日",
        href,
        ctaLabel: "対象商品",
      }}
    />
  );
}

export { BlackFridayBanner };
export { BlackFridayBannerExample as Example };
