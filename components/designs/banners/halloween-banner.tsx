"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * ハロウィン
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

function HalloweenBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative overflow-hidden bg-[#352344] px-5 py-6 text-white sm:px-8 ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 80 80" className="absolute right-6 top-5 size-16">
        <path
          d="M40 9c-6-7-15-7-18 1-10-3-17 4-15 13C0 30 4 40 12 43c-2 10 5 17 15 15 4 9 15 10 20 2 10 2 17-6 14-15 8-6 8-17-1-22 3-9-5-17-15-14-1-3-3-4-5 0Z"
          fill="#ed9143"
        />
        <path
          d="m24 31 8 3-7 3m22-6-8 3 7 3m-13 9 7-2"
          fill="none"
          stroke="#38263b"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>
      <div className="relative max-w-2xl">
        <p className="text-xs font-semibold text-[#f4c484]">{period ?? "10月限定"}</p>
        <h2 className="mt-1 text-2xl font-bold">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-white/80">{description}</p>}
        <BannerAction
          href={href}
          label={ctaLabel}
          className="mt-4 border-[#ffd39a] text-white hover:bg-white/10"
        />
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function HalloweenBannerExample() {
  return (
    <HalloweenBanner
      {...{
        title: "秋の夜の館内イベント",
        description: "仮装をしなくてもご参加いただけます。",
        period: "10月31日開催",
        href,
        ctaLabel: "イベント詳細",
      }}
    />
  );
}

export { HalloweenBanner };
export { HalloweenBannerExample as Example };
