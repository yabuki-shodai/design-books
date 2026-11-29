"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 秋・紅葉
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

function AutumnBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative grid gap-4 overflow-hidden bg-[#eee4d6] px-5 py-6 text-[#4b3026] sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div className="absolute right-5 top-0 flex gap-2 opacity-70" aria-hidden="true">
        <span className="mt-5 h-16 w-8 rotate-[-24deg] rounded-[100%_0_100%_0] bg-[#a84a31]" />
        <span className="mt-2 h-14 w-7 rotate-[20deg] rounded-[100%_0_100%_0] bg-[#c07a35]" />
        <span className="mt-8 h-12 w-6 rotate-[45deg] rounded-[100%_0_100%_0] bg-[#7b4932]" />
      </div>
      <div className="relative">
        <p className="text-xs font-semibold text-[#89553a]">{period ?? "秋の特集"}</p>
        <h2 className="mt-1 font-serif text-2xl font-medium">{title}</h2>
        {description && <p className="mt-2 max-w-2xl text-sm leading-6">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="relative border-[#704631]" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function AutumnBannerExample() {
  return (
    <AutumnBanner
      {...{
        title: "山の色づきを訪ねる旅",
        description: "紅葉の見ごろと、周辺の散策路をご紹介します。",
        period: "秋の観光案内",
        href,
        ctaLabel: "見どころを見る",
      }}
    />
  );
}

export { AutumnBanner };
export { AutumnBannerExample as Example };
