"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 夏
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

function SummerBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative overflow-hidden bg-[#126c82] px-5 py-7 text-white sm:px-9 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-10 size-48 rounded-full border-[18px] border-[#e6bc55]/90"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 180 60"
        className="absolute bottom-0 right-0 h-14 w-40 text-[#6bb7be]"
      >
        <path d="M0 25c22-25 44 25 66 0s44 25 66 0 34 8 48 0v35H0Z" fill="currentColor" />
      </svg>
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#bfe7e5]">{period ?? "夏季限定"}</p>
          <h2 className="mt-2 text-2xl font-semibold">{title}</h2>
          {description && (
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/85">{description}</p>
          )}
        </div>
        <BannerAction
          href={href}
          label={ctaLabel}
          className="border-white text-white hover:bg-white/10"
        />
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function SummerBannerExample() {
  return (
    <SummerBanner
      {...{
        title: "夏の海辺で、ゆっくり過ごす",
        description: "海水浴場まで徒歩5分。夕食は地元の魚をご用意します。",
        period: "夏の宿泊プラン",
        href,
        ctaLabel: "プランを見る",
      }}
    />
  );
}

export { SummerBanner };
export { SummerBannerExample as Example };
