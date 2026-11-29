"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 新商品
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

type CampaignProps = BannerBaseProps & {
  amount?: string;
  previousAmount?: string;
  period?: string;
  couponCode?: string;
  href: string;
  ctaLabel: string;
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

function NewProductBanner({
  title,
  description,
  amount,
  href,
  ctaLabel,
  className = "",
}: CampaignProps) {
  return (
    <BannerFrame
      className={`grid overflow-hidden bg-neutral-950 text-white sm:grid-cols-[1.4fr_1fr] ${className}`}
    >
      <div className="flex flex-col justify-center p-6 sm:p-9">
        <p className="text-xs font-bold tracking-wider text-lime-300">NEW ARRIVAL</p>
        <h2 className="mt-2 text-2xl font-semibold">{title}</h2>
        {description && (
          <p className="mt-2 max-w-lg text-sm leading-6 text-neutral-300">{description}</p>
        )}
        <BannerAction
          href={href}
          label={ctaLabel}
          className="mt-5 w-fit border-white text-white hover:bg-white/10"
        />
      </div>
      <div className="flex min-h-36 items-center justify-center bg-lime-200 px-5 py-7 text-center text-neutral-950">
        <span className="max-w-sm text-3xl font-bold leading-tight">
          {amount ?? "新しい定番を、今日から。"}
        </span>
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function NewProductBannerExample() {
  return (
    <NewProductBanner
      {...{
        title: "台所になじむ、琺瑯の保存容器",
        description: "におい移りしにくく、冷蔵庫から食卓までそのまま使えます。",
        amount: "白と青の2色",
        href,
        ctaLabel: "商品を見る",
      }}
    />
  );
}

export { NewProductBanner };
export { NewProductBannerExample as Example };
