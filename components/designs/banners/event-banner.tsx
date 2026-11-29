"use client";

import { type ReactNode, type ComponentProps } from "react";
import { CalendarDays } from "lucide-react";

/**
 * イベント開催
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

function EventBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "参加方法を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`grid gap-5 bg-[#163a35] p-5 text-white sm:grid-cols-[130px_1fr_auto] sm:items-center sm:p-7 ${className}`}
    >
      <div className="border-b border-white/30 pb-3 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
        <CalendarDays aria-hidden="true" className="mb-2 size-5 text-[#d5c594]" />
        <p className="text-xs text-white/75">開催日時</p>
        <time className="mt-1 block text-sm font-semibold tabular-nums">{date}</time>
      </div>
      <div>
        <p className="text-xs font-semibold text-[#e4d8b5]">参加無料・オンライン</p>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-white/80">{description}</p>}
      </div>
      {href && (
        <BannerAction
          href={href}
          label={ctaLabel}
          className="border-white text-white hover:bg-white/10"
        />
      )}
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function EventBannerExample() {
  return (
    <EventBanner
      {...{
        title: "はじめての木工教室を開催します",
        description: "小さな棚を作りながら、木材と道具の扱い方を学びます。",
        date: "7月18日（土）10:00",
        href,
        ctaLabel: "参加方法",
      }}
    />
  );
}

export { EventBanner };
export { EventBannerExample as Example };
