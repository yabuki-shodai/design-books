"use client";

import { type ReactNode, type ComponentProps, type PointerEvent } from "react";
import styles from "./interactive-banner.module.css";

/**
 * ポインター連動
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: interactive-banner.module.css を同じ階層に配置。
 */

type BannerBaseProps = {
  title: string;
  description?: string;
  label?: string;
  href?: string;
  ctaLabel?: string;
  className?: string;
};

type DynamicProps = BannerBaseProps & {
  href?: string;
  ctaLabel?: string;
  className?: string;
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

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function InteractiveBanner({ title, description, href, ctaLabel, className = "" }: DynamicProps) {
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
  };
  return (
    <BannerFrame
      onPointerMove={onPointerMove}
      className={`${styles.interactive} border border-[#aac2d2] bg-[#eaf2f6] px-5 py-6 text-[#1f4053] sm:px-8 ${className}`}
    >
      <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#426d84]">サービスのご案内</p>
          <h2 className="mt-1 text-xl font-semibold">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6 text-[#496274]">{description}</p>}
        </div>
        {href && ctaLabel && (
          <BannerAction href={href} label={ctaLabel} className="border-[#315b72]" />
        )}
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

function InteractiveBannerExample() {
  return (
    <InteractiveBanner
      {...{
        title: "製品の導入についてご相談ください",
        description: "利用規模に合わせて、担当者が構成をご案内します。",
        href,
        ctaLabel: "相談する",
      }}
    />
  );
}

export { InteractiveBanner };
export { InteractiveBannerExample as Example };
