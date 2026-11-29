"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 枠線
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

function OutlineBanner(props: BannerBaseProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-4 border-2 border-neutral-800 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7 ${props.className ?? ""}`}
    >
      <div className="border-l-4 border-amber-500 pl-4">
        <BannerCopy {...props} />
      </div>
      <BannerCallToAction {...props} className="border-neutral-800" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function OutlineBannerExample() {
  return (
    <OutlineBanner
      {...{
        title: "登録情報をご確認ください",
        description: "連絡先に変更がある場合は、マイページから更新をお願いします。",
        href,
        ctaLabel: "登録情報を確認",
      }}
    />
  );
}

export { OutlineBanner };
export { OutlineBannerExample as Example };
