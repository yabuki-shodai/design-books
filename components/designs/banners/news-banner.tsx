"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * ニュース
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

function NewsBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "記事を読む",
  category = "ニュース",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`grid gap-4 bg-neutral-100 p-5 sm:grid-cols-[100px_1fr_auto] sm:items-center ${className}`}
    >
      <div className="border-r border-neutral-300 pr-3">
        <time className="block text-xs tabular-nums text-neutral-600">{date}</time>
        <span className="mt-2 inline-block text-xs font-semibold text-blue-800">{category}</span>
      </div>
      <div>
        <h2 className="text-base font-semibold leading-snug text-neutral-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
      </div>
      {href && <BannerAction href={href} label={ctaLabel} className="border-neutral-700" />}
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function NewsBannerExample() {
  return (
    <NewsBanner
      {...{
        title: "県内3拠点で相談窓口を開設しました",
        description: "予約なしでもご利用いただけます。",
        date: "2026.06.12",
        category: "店舗情報",
        href,
        ctaLabel: "場所を確認",
      }}
    />
  );
}

export { NewsBanner };
export { NewsBannerExample as Example };
