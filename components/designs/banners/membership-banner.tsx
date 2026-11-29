"use client";

import { type ReactNode, type ComponentProps } from "react";
import { UsersRound } from "lucide-react";

/**
 * 会員サービス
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

function MembershipBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`grid gap-5 border border-[#d7c89b] bg-[#f8f5eb] p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-7 ${className}`}
    >
      <UsersRound aria-hidden="true" className="size-8 text-[#89723c]" />
      <div>
        <p className="text-xs font-semibold text-[#796534]">会員プログラム</p>
        <h2 className="mt-1 font-serif text-xl font-medium text-[#433a27]">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#655b43]">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#796534] text-[#514525]" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function MembershipBannerExample() {
  return (
    <MembershipBanner
      {...{
        title: "会員限定の修理相談をご利用いただけます",
        description: "購入後のメンテナンスや部品交換についてご相談ください。",
        href,
        ctaLabel: "会員サービス",
      }}
    />
  );
}

export { MembershipBanner };
export { MembershipBannerExample as Example };
