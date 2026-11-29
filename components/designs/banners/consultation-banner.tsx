"use client";

import { type ReactNode, type ComponentProps } from "react";
import { MessageCircle } from "lucide-react";

/**
 * 無料相談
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

function ConsultationBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`grid gap-5 bg-[#f5eee4] px-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#8a5e3d]">初回相談は無料</p>
        <h2 className="mt-1 text-xl font-semibold text-[#3f3127]">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#665647]">{description}</p>}
      </div>
      <div className="flex items-center gap-3">
        <MessageCircle aria-hidden="true" className="hidden size-5 text-[#8a5e3d] sm:block" />
        <BannerAction href={href} label={ctaLabel} className="border-[#76513a] text-[#573c2d]" />
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function ConsultationBannerExample() {
  return (
    <ConsultationBanner
      {...{
        title: "住まいづくりの資金計画を相談",
        description: "土地や間取りが決まる前でも、予算の考え方をご案内します。",
        href,
        ctaLabel: "相談日を選ぶ",
      }}
    />
  );
}

export { ConsultationBanner };
export { ConsultationBannerExample as Example };
