"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 縦長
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

type ShapeProps = BannerBaseProps & {
  href: string;
  ctaLabel: string;
  placement?: "static" | "fixed";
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

function VerticalBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <BannerFrame
      className={`mx-auto flex min-h-[360px] max-w-xs flex-col justify-between border border-neutral-200 bg-[#f8f5ee] p-6 text-center ${className}`}
    >
      <div>
        <div aria-hidden="true" className="mx-auto mb-5 h-1 w-12 bg-[#a24f36]" />
        <p className="text-xs font-semibold text-[#78503c]">縦長バナー</p>
        <h2 className="mt-3 text-2xl font-semibold leading-relaxed">{title}</h2>
        {description && <p className="mt-3 text-sm leading-6 text-neutral-700">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="mx-auto border-[#78503c]" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function VerticalBannerExample() {
  return (
    <VerticalBanner
      {...{
        title: "読みたい本と出会う夏",
        description: "スタッフが選んだ新刊と定番の本を集めました。",
        href,
        ctaLabel: "特集を見る",
      }}
    />
  );
}

export { VerticalBanner };
export { VerticalBannerExample as Example };
