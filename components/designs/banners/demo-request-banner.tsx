"use client";

import { type ReactNode, type ComponentProps } from "react";
import { Headphones } from "lucide-react";

/**
 * デモ申し込み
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

function DemoRequestBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-5 border border-neutral-200 bg-white px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="mt-1 grid size-10 shrink-0 place-items-center bg-[#e8f0f4] text-[#31576d]">
          <Headphones aria-hidden="true" className="size-5" />
        </div>
        <div>
          <p className="text-xs font-semibold text-[#31576d]">画面を見ながらご案内します</p>
          <h2 className="mt-1 text-xl font-semibold text-neutral-950">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
        </div>
      </div>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="border-[#31576d] bg-[#31576d] text-white hover:bg-[#24475b]"
      />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function DemoRequestBannerExample() {
  return (
    <DemoRequestBanner
      {...{
        title: "実際の画面を見ながら相談できます",
        description: "担当者が基本操作と導入までの流れをご説明します。",
        href,
        ctaLabel: "デモを予約",
      }}
    />
  );
}

export { DemoRequestBanner };
export { DemoRequestBannerExample as Example };
