"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 周年記念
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

type NoticeProps = BannerBaseProps & {
  date?: string;
  href?: string;
  ctaLabel?: string;
  category?: string;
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

function AnniversaryBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "記念企画を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`relative grid gap-5 overflow-hidden border-y border-[#ae8b4c] bg-[#f7f2e7] px-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:px-9 ${className}`}
    >
      <span
        className="absolute right-3 top-2 font-serif text-6xl leading-none text-[#ae8b4c]/20"
        aria-hidden="true"
      >
        十
      </span>
      <div className="relative">
        <p className="text-xs font-semibold tracking-wide text-[#80652f]">{date}</p>
        <h2 className="mt-1 font-serif text-xl font-medium text-[#382f20]">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-[#5e5340]">{description}</p>}
      </div>
      {href && (
        <BannerAction href={href} label={ctaLabel} className="border-[#80652f] text-[#554323]" />
      )}
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function AnniversaryBannerExample() {
  return (
    <AnniversaryBanner
      {...{
        title: "創業30周年を迎えました",
        description: "地域の皆さまへの感謝を込めて、記念展示を開催します。",
        date: "1996 — 2026",
        href,
        ctaLabel: "記念企画",
      }}
    />
  );
}

export { AnniversaryBanner };
export { AnniversaryBannerExample as Example };
