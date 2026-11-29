"use client";

import { type ReactNode, type ComponentProps } from "react";
import { FileText } from "lucide-react";

/**
 * 機能リリース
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

function ReleaseBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "変更内容を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border border-blue-200 bg-blue-50 px-5 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center ${className}`}
    >
      <div className="flex size-12 items-center justify-center bg-blue-800 text-white">
        <FileText aria-hidden="true" className="size-5" />
      </div>
      <div>
        <p className="text-xs font-semibold text-blue-800">機能追加　{date}</p>
        <h2 className="mt-1 text-lg font-semibold text-blue-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-blue-900/80">{description}</p>}
      </div>
      {href && (
        <BannerAction href={href} label={ctaLabel} className="border-blue-800 text-blue-950" />
      )}
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function ReleaseBannerExample() {
  return (
    <ReleaseBanner
      {...{
        title: "請求書の一括ダウンロードに対応しました",
        description: "月ごとの請求書をまとめて保存できます。",
        date: "6月12日",
        href,
        ctaLabel: "使い方を見る",
      }}
    />
  );
}

export { ReleaseBanner };
export { ReleaseBannerExample as Example };
