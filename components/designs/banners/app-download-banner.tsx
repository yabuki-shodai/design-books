"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * アプリダウンロード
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

type CtaProps = BannerBaseProps & {
  href: string;
  ctaLabel: string;
  secondaryLabel?: string;
  secondaryHref?: string;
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

function AppDownloadBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`grid gap-5 overflow-hidden border border-neutral-200 bg-[#f4f1e9] sm:grid-cols-[1fr_auto] sm:items-center ${className}`}
    >
      <div className="px-5 py-6 sm:px-8">
        <p className="text-xs font-semibold text-[#6a5938]">公式アプリ</p>
        <h2 className="mt-1 text-xl font-semibold text-neutral-950">{title}</h2>
        {description && (
          <p className="mt-1 max-w-2xl text-sm leading-6 text-neutral-700">{description}</p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <BannerAction
            href={href}
            label={ctaLabel}
            className="border-neutral-800 bg-neutral-900 text-white hover:bg-neutral-800"
          />
          <span className="text-xs text-neutral-600">iOS / Android 対応</span>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="hidden h-full min-h-44 w-40 items-end justify-center border-l border-[#d9d1bd] bg-[#e8e2d2] pt-5 sm:flex"
      >
        <div className="flex h-40 w-20 items-center justify-center rounded-t-[1.25rem] border-[5px] border-neutral-800 bg-white text-center text-xs font-semibold leading-4 text-[#48634f]">
          予約・
          <br />
          お知らせ
        </div>
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function AppDownloadBannerExample() {
  return (
    <AppDownloadBanner
      {...{
        title: "予約確認とお知らせをアプリで",
        description: "来店前日の通知や、予約内容の変更をスマートフォンで確認できます。",
        href,
        ctaLabel: "アプリの詳細",
      }}
    />
  );
}

export { AppDownloadBanner };
export { AppDownloadBannerExample as Example };
