"use client";

import { type ReactNode, type ComponentProps } from "react";
import { Bell } from "lucide-react";

/**
 * 重要なお知らせ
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

function ImportantNoticeBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "対応方法を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border border-red-300 bg-white px-5 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-start ${className}`}
    >
      <span className="flex min-h-8 items-center gap-2 bg-red-700 px-3 text-xs font-bold text-white">
        <Bell aria-hidden="true" className="size-4" />
        重要なお知らせ
      </span>
      <div>
        <h2 className="text-base font-semibold text-neutral-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-700">{description}</p>}
        {date && <time className="mt-2 block text-xs text-neutral-500">{date}</time>}
      </div>
      {href && (
        <a
          href={href}
          className="inline-flex min-h-10 items-center text-sm font-medium text-red-800 underline underline-offset-4"
        >
          {ctaLabel}
        </a>
      )}
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function AlertBannerExample() {
  return (
    <ImportantNoticeBanner
      {...{
        title: "一部の配送に遅れが発生しています",
        description: "大雨の影響により、対象地域へのお届けに通常より1〜2日かかる場合があります。",
        date: "2026年6月12日更新",
        href,
        ctaLabel: "対象地域",
      }}
    />
  );
}

export { ImportantNoticeBanner };
export { AlertBannerExample as Example };
export { ImportantNoticeBanner as AlertBanner };
