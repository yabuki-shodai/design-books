"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * レクタングル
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

function RectangleBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <BannerFrame
      className={`mx-auto grid aspect-[6/5] max-w-[30rem] content-between border border-neutral-200 bg-white p-5 shadow-sm ${className}`}
    >
      <div>
        <span className="inline-block border-b-2 border-[#a74932] pb-1 text-xs font-semibold text-[#813c2c]">
          おすすめ
        </span>
        <h2 className="mt-3 text-xl font-semibold leading-snug text-neutral-950">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-neutral-600">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="w-fit border-neutral-800" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function RectangleBannerExample() {
  return (
    <RectangleBanner
      {...{
        title: "小さな修理もご相談ください",
        description: "家具のがたつきや塗装の補修を承ります。",
        href,
        ctaLabel: "修理の相談",
      }}
    />
  );
}

export { RectangleBanner };
export { RectangleBannerExample as Example };
