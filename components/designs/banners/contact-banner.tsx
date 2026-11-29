"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * お問い合わせ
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

function ContactBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`grid gap-5 border border-[#b8c8dc] bg-[#f1f5fa] px-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#395979]">ご相談・お問い合わせ</p>
        <h2 className="mt-1 text-xl font-semibold text-[#1d3550]">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-[#4d6276]">{description}</p>}
      </div>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="border-[#254766] bg-[#254766] text-white hover:bg-[#1c3956]"
      />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function ContactBannerExample() {
  return (
    <ContactBanner
      {...{
        title: "導入前のご質問に担当者がお答えします",
        description: "利用人数や運用方法が決まっていない段階でもご相談いただけます。",
        href,
        ctaLabel: "お問い合わせ",
      }}
    />
  );
}

export { ContactBanner };
export { ContactBannerExample as Example };
