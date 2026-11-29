"use client";

import { type ReactNode, type ComponentProps } from "react";
import { CalendarDays } from "lucide-react";

/**
 * 予約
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

function ReservationBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`grid gap-5 border-t-4 border-[#356b5b] bg-[#edf3ee] p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7 ${className}`}
    >
      <div>
        <p className="flex items-center gap-2 text-xs font-semibold text-[#356b5b]">
          <CalendarDays aria-hidden="true" className="size-4" />
          来店・利用予約
        </p>
        <h2 className="mt-1 text-xl font-semibold text-[#233f35]">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#52665d]">{description}</p>}
      </div>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="border-[#356b5b] bg-[#356b5b] text-white hover:bg-[#285749]"
      />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function ReservationBannerExample() {
  return (
    <ReservationBanner
      {...{
        title: "ご希望の日時を選んで来店予約",
        description: "予約の変更やキャンセルは前日まで受け付けています。",
        href,
        ctaLabel: "日時を選ぶ",
      }}
    />
  );
}

export { ReservationBanner };
export { ReservationBannerExample as Example };
