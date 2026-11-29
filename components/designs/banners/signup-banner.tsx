"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 会員登録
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

function SignupBanner({
  title,
  description,
  href,
  ctaLabel,
  secondaryLabel,
  secondaryHref,
  className = "",
}: CtaProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-5 bg-[#17473e] px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#c5dfd3]">登録は無料です</p>
        <h2 className="mt-1 text-xl font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-white/80">{description}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <BannerAction
          href={href}
          label={ctaLabel}
          className="border-white bg-white text-[#17473e] hover:bg-[#edf5f0]"
        />
        {secondaryLabel && secondaryHref && (
          <a
            href={secondaryHref}
            className="min-h-11 inline-flex items-center text-sm underline underline-offset-4"
          >
            {secondaryLabel}
          </a>
        )}
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function SignupBannerExample() {
  return (
    <SignupBanner
      {...{
        title: "登録して、注文履歴をまとめて管理",
        description: "会員登録後に購入手続きを短縮できます。",
        href,
        ctaLabel: "無料で登録",
        secondaryLabel: "利用条件",
        secondaryHref: "/categories/banner",
      }}
    />
  );
}

export { SignupBanner };
export { SignupBannerExample as Example };
