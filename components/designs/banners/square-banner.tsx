"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 正方形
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

function SquareBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <BannerFrame
      className={`mx-auto flex aspect-square max-w-sm flex-col items-start justify-between border border-[#d5c79e] bg-[#f2eddc] p-6 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#806d3a]">正方形 300 × 300</p>
        <h2 className="mt-3 text-2xl font-semibold leading-tight text-[#332f22]">{title}</h2>
        {description && <p className="mt-3 text-sm leading-6 text-[#57513f]">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#706038]" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function SquareBannerExample() {
  return (
    <SquareBanner
      {...{
        title: "季節の果実を、産地から。",
        description: "収穫時期に合わせて農園から直送します。",
        href,
        ctaLabel: "入荷予定を見る",
      }}
    />
  );
}

export { SquareBanner };
export { SquareBannerExample as Example };
