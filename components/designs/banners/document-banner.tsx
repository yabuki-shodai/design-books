"use client";

import { type ReactNode, type ComponentProps } from "react";
import { ArrowDownToLine } from "lucide-react";

/**
 * 資料ダウンロード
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

function DownloadBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-5 border border-neutral-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7 ${className}`}
    >
      <div className="flex items-center gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center bg-[#e8eee6] text-[#345443]">
          <ArrowDownToLine aria-hidden="true" className="size-6" />
        </div>
        <div>
          <p className="text-xs font-semibold text-[#49634d]">製品資料・導入ガイド</p>
          <h2 className="mt-1 text-lg font-semibold text-neutral-950">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
        </div>
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#425a47] text-[#344c39]" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function DocumentBannerExample() {
  return (
    <DownloadBanner
      {...{
        title: "サービス内容と料金を一冊にまとめました",
        description: "機能一覧、導入手順、サポート体制をご覧いただけます。",
        href,
        ctaLabel: "資料をダウンロード",
      }}
    />
  );
}

export { DownloadBanner };
export { DocumentBannerExample as Example };
export { DownloadBanner as DocumentBanner };
