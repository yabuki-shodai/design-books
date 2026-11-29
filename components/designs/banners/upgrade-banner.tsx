"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * プラン変更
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

function UpgradeBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`relative overflow-hidden bg-[#172f49] px-5 py-6 text-white sm:px-8 ${className}`}
    >
      <div
        className="absolute inset-y-0 right-0 w-1/3 -skew-x-12 bg-[#284968]"
        aria-hidden="true"
      />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#b8d4ed]">プランのご案内</p>
          <h2 className="mt-1 text-xl font-semibold">{title}</h2>
          {description && (
            <p className="mt-1 max-w-2xl text-sm leading-6 text-white/80">{description}</p>
          )}
        </div>
        <BannerAction
          href={href}
          label={ctaLabel}
          className="border-white text-white hover:bg-white/10"
        />
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function UpgradeBannerExample() {
  return (
    <UpgradeBanner
      {...{
        title: "利用人数が増えたらプランを見直せます",
        description: "変更前に料金と各プランの機能をご確認ください。",
        href,
        ctaLabel: "プランを比較",
      }}
    />
  );
}

export { UpgradeBanner };
export { UpgradeBannerExample as Example };
