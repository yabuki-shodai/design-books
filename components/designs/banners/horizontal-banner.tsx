"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 横長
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

type ShapeProps = BannerBaseProps & {
  href: string;
  ctaLabel: string;
  placement?: "static" | "fixed";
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

function HorizontalBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border border-neutral-200 bg-[#eff3f6] p-5 sm:grid-cols-[1fr_auto] sm:items-center ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#345b75]">横長 1200 × 300</p>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#345b75]" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function HorizontalBannerExample() {
  return (
    <HorizontalBanner
      {...{
        title: "法人向け窓口の受付時間が変わります",
        description: "平日の電話受付を18時まで延長します。",
        href,
        ctaLabel: "受付時間",
      }}
    />
  );
}

export { HorizontalBanner };
export { HorizontalBannerExample as Example };
