"use client";

import { type ReactNode, type ComponentProps } from "react";
import { Clock3 } from "lucide-react";

/**
 * プレスリリース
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

type NoticeProps = BannerBaseProps & {
  date?: string;
  href?: string;
  ctaLabel?: string;
  category?: string;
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

function PressReleaseBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "発表資料を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border border-neutral-200 bg-white p-5 sm:grid-cols-[64px_1fr_auto] sm:items-center ${className}`}
    >
      <div className="flex size-14 items-center justify-center border border-neutral-300 text-neutral-700">
        <Clock3 aria-hidden="true" className="size-5" />
      </div>
      <div>
        <p className="text-xs font-semibold text-neutral-500">PRESS RELEASE　{date}</p>
        <h2 className="mt-1 text-base font-semibold leading-snug text-neutral-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
      </div>
      {href && <BannerAction href={href} label={ctaLabel} className="border-neutral-700" />}
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function PressReleaseBannerExample() {
  return (
    <PressReleaseBanner
      {...{
        title: "木材の端材を活用した新シリーズを発売",
        description: "製造工程で生じる端材を、日用品として再利用します。",
        date: "2026年6月12日",
        href,
        ctaLabel: "発表内容",
      }}
    />
  );
}

export { PressReleaseBanner };
export { PressReleaseBannerExample as Example };
