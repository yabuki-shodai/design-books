"use client";

import { type ReactNode, type ComponentProps } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * 一般のお知らせ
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

function AnnouncementBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "詳細を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-3 border-y border-neutral-200 py-4 sm:flex-row sm:items-center sm:gap-6 ${className}`}
    >
      <span className="shrink-0 text-sm font-semibold text-neutral-500">お知らせ</span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {date && <time className="text-xs tabular-nums text-neutral-500">{date}</time>}
          <h2 className="text-sm font-medium text-neutral-900 sm:text-base">{title}</h2>
        </div>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
      </div>
      {href && (
        <a
          href={href}
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium underline underline-offset-4"
        >
          {ctaLabel}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      )}
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function NoticeBannerExample() {
  return (
    <AnnouncementBanner
      {...{
        title: "会員ページの表示を一部変更しました",
        description: "注文履歴と領収書を同じ画面から確認できます。",
        date: "2026年6月12日",
        href,
        ctaLabel: "変更点",
      }}
    />
  );
}

export { AnnouncementBanner };
export { NoticeBannerExample as Example };
export { AnnouncementBanner as NoticeBanner };
