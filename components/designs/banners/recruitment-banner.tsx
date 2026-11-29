"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 採用情報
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

function RecruitmentBanner({
  title,
  description,
  href,
  ctaLabel = "募集要項を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-4 bg-[#e6f0ed] px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#28624f]">採用情報</p>
        <h2 className="mt-1 text-xl font-semibold text-[#173e32]">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#31594e]">{description}</p>}
      </div>
      {href && (
        <BannerAction href={href} label={ctaLabel} className="border-[#28624f] text-[#173e32]" />
      )}
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function RecruitmentBannerExample() {
  return (
    <RecruitmentBanner
      {...{
        title: "店舗運営スタッフを募集しています",
        description: "地域のお客さまと長く関係を築く仕事です。勤務条件と仕事内容をご確認ください。",
        href,
        ctaLabel: "募集要項",
      }}
    />
  );
}

export { RecruitmentBanner };
export { RecruitmentBannerExample as Example };
