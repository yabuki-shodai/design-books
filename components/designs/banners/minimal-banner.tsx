"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * ミニマル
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

function BannerCopy({
  title,
  description,
  label,
  titleClassName = "",
  descriptionClassName = "",
}: Pick<BannerBaseProps, "title" | "description" | "label"> & {
  titleClassName?: string;
  descriptionClassName?: string;
}) {
  return (
    <div className="min-w-0">
      {label ? <p className="mb-2 text-xs font-semibold tracking-wide">{label}</p> : null}
      <h2 className={`text-lg font-semibold leading-snug sm:text-xl ${titleClassName}`}>{title}</h2>
      {description ? (
        <p className={`mt-2 text-sm leading-6 ${descriptionClassName}`}>{description}</p>
      ) : null}
    </div>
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

function BannerCallToAction({
  href,
  ctaLabel,
  className = "",
}: Pick<BannerBaseProps, "href" | "ctaLabel"> & {
  className?: string;
}) {
  if (!href || !ctaLabel) return null;
  return <BannerAction href={href} label={ctaLabel} className={className} />;
}

function MinimalBanner(props: BannerBaseProps) {
  return (
    <BannerFrame
      className={`grid gap-4 py-5 sm:grid-cols-[1fr_auto] sm:items-end ${props.className ?? ""}`}
    >
      <div className="max-w-3xl border-b border-neutral-300 pb-4">
        <BannerCopy
          {...props}
          titleClassName="font-medium"
          descriptionClassName="text-neutral-600"
        />
      </div>
      <BannerCallToAction {...props} className="border-0 px-0 underline underline-offset-4" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function MinimalBannerExample() {
  return (
    <MinimalBanner
      {...{
        title: "ご利用ガイドを更新しました",
        description: "申請から承認までの手順を見直し、最新の画面に合わせました。",
        href,
        ctaLabel: "ガイドを読む",
      }}
    />
  );
}

export { MinimalBanner };
export { MinimalBannerExample as Example };
