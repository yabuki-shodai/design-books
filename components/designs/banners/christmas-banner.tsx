"use client";

import { type ReactNode, type ComponentProps } from "react";
import { TreePine } from "lucide-react";

/**
 * クリスマス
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

type SeasonalProps = BannerBaseProps & {
  href: string;
  ctaLabel: string;
  period?: string;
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

function ChristmasBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative flex flex-col gap-4 overflow-hidden bg-[#194a3a] px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div
        className="absolute right-8 top-0 hidden h-28 w-px bg-[#d7bf7d] sm:block"
        aria-hidden="true"
      />
      <TreePine
        aria-hidden="true"
        className="absolute right-5 top-3 hidden size-16 text-[#d7bf7d] sm:block"
      />
      <div>
        <p className="text-xs font-semibold text-[#e4d7ac]">{period ?? "冬の贈りもの"}</p>
        <h2 className="mt-1 font-serif text-2xl">{title}</h2>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/85">{description}</p>
        )}
      </div>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="border-[#e4d7ac] text-white hover:bg-white/10"
      />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function ChristmasBannerExample() {
  return (
    <ChristmasBanner
      {...{
        title: "冬の食卓を彩る予約ケーキ",
        description: "店頭受け取りの日時を選んでご予約ください。",
        period: "クリスマス予約",
        href,
        ctaLabel: "ケーキを選ぶ",
      }}
    />
  );
}

export { ChristmasBanner };
export { ChristmasBannerExample as Example };
