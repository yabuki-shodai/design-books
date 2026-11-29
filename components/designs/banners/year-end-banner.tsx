"use client";

import { type ReactNode, type ComponentProps } from "react";
import { Snowflake } from "lucide-react";

/**
 * 年末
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

function YearEndBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border-y border-[#8c7561] bg-[#f2eee8] px-5 py-6 text-[#3e352d] sm:grid-cols-[auto_1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div className="flex size-12 items-center justify-center border border-[#8c7561] text-[#755b47]">
        <Snowflake aria-hidden="true" className="size-6" />
      </div>
      <div>
        <p className="text-xs font-semibold text-[#755b47]">{period ?? "年末のご案内"}</p>
        <h2 className="mt-1 text-xl font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#62584e]">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#665342]" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function YearEndBannerExample() {
  return (
    <YearEndBanner
      {...{
        title: "年末年始の営業日について",
        description: "12月30日から1月3日まで休業いたします。",
        period: "2026–2027",
        href,
        ctaLabel: "営業日を見る",
      }}
    />
  );
}

export { YearEndBanner };
export { YearEndBannerExample as Example };
