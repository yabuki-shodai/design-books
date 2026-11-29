"use client";

import { type ReactNode, type ComponentProps } from "react";
import { FileText } from "lucide-react";

/**
 * 利用規約の変更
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

function PolicyUpdateBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "改定内容を確認",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-4 border border-stone-300 bg-stone-50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div className="flex items-start gap-3">
        <FileText aria-hidden="true" className="mt-1 size-5 shrink-0 text-stone-700" />
        <div>
          <p className="text-xs font-semibold text-stone-700">規約改定のお知らせ　{date}</p>
          <h2 className="mt-1 text-base font-semibold text-stone-950">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6 text-stone-700">{description}</p>}
        </div>
      </div>
      {href && <BannerAction href={href} label={ctaLabel} className="border-stone-700" />}
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function PolicyUpdateBannerExample() {
  return (
    <PolicyUpdateBanner
      {...{
        title: "プライバシーポリシーを改定します",
        description: "お問い合わせ窓口の案内を更新しました。",
        date: "2026年7月1日適用",
        href,
        ctaLabel: "改定内容",
      }}
    />
  );
}

export { PolicyUpdateBanner };
export { PolicyUpdateBannerExample as Example };
