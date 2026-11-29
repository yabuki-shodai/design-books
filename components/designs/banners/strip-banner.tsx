"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 帯状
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

function StripBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <BannerFrame
      className={`flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#dbc76f] bg-[#fff9d8] px-5 py-3 text-[#3c3822] ${className}`}
    >
      <span className="shrink-0 bg-[#6b5c20] px-2 py-1 text-xs font-bold text-white">ご案内</span>
      <h2 className="min-w-0 flex-1 text-sm font-semibold leading-6 sm:text-base">
        {title}
        {description && <span className="ml-2 font-normal text-neutral-700">{description}</span>}
      </h2>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="min-h-9 border-[#6b5c20] px-3 py-1 text-xs"
      />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function StripBannerExample() {
  return (
    <StripBanner
      {...{
        title: "配送料の改定について",
        description: "7月1日受付分より新料金を適用します。",
        href,
        ctaLabel: "詳細",
      }}
    />
  );
}

export { StripBanner };
export { StripBannerExample as Example };
