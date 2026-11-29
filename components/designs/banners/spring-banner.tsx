"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 春・新生活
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

function SpringBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative overflow-hidden bg-[#f1f4e9] px-5 py-6 text-[#324434] sm:px-8 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 120 80"
        className="absolute right-4 top-2 h-20 w-28 opacity-80"
      >
        <path
          d="M20 64c28-8 42-22 72-50M46 46c-2-18-11-25-22-27 0 14 7 24 22 27Zm18-15c2-17 12-24 25-24-1 13-10 23-25 24Zm-8 18c13-12 26-12 37-5-9 9-21 11-37 5Z"
          fill="#cdd8b9"
          stroke="#79916e"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <div className="relative max-w-2xl">
        <p className="text-xs font-semibold text-[#647c55]">{period ?? "春の新生活"}</p>
        <h2 className="mt-1 text-2xl font-semibold">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6">{description}</p>}
        <BannerAction href={href} label={ctaLabel} className="mt-4 border-[#566e4d]" />
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function SpringBannerExample() {
  return (
    <SpringBanner
      {...{
        title: "新生活の道具を揃える",
        description: "毎日の台所で使いやすい道具を集めました。",
        period: "春の特集",
        href,
        ctaLabel: "特集を見る",
      }}
    />
  );
}

export { SpringBanner };
export { SpringBannerExample as Example };
