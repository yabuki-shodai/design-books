"use client";

import { type ReactNode, type ComponentProps } from "react";
import { Sun } from "lucide-react";

/**
 * ゴールデンウィーク
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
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

function GoldenWeekBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`grid gap-5 border-y-4 border-[#e2a63b] bg-[#fff4d9] px-5 py-6 text-[#3c3628] sm:grid-cols-[auto_1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div
        aria-hidden="true"
        className="grid size-14 place-items-center rounded-full border-2 border-[#d79728] text-[#a56920]"
      >
        <Sun className="size-7" />
      </div>
      <div>
        <p className="text-xs font-semibold text-[#94621d]">{period ?? "ゴールデンウィーク"}</p>
        <h2 className="mt-1 text-xl font-bold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#8b5b1d]" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function GoldenWeekBannerExample() {
  return (
    <GoldenWeekBanner
      {...{
        title: "連休は工房で木工体験",
        description: "親子で参加できる半日のワークショップです。",
        period: "5月3日〜5日",
        href,
        ctaLabel: "空席を見る",
      }}
    />
  );
}

export { GoldenWeekBanner };
export { GoldenWeekBannerExample as Example };
