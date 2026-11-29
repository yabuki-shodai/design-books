"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * グラデーション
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

function GradientBanner(
  props: BannerBaseProps & {
    colors?: readonly [string, string];
  },
) {
  const [from, to] = props.colors ?? ["#075985", "#0f766e"];
  return (
    <BannerFrame
      className={`flex flex-col gap-4 px-6 py-7 text-white sm:flex-row sm:items-center sm:justify-between ${props.className ?? ""}`}
      style={{ backgroundImage: `linear-gradient(110deg, ${from}, ${to})` }}
    >
      <BannerCopy {...props} descriptionClassName="text-white/85" />
      <BannerCallToAction {...props} className="border-white text-white hover:bg-white/10" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function GradientBannerExample() {
  return (
    <GradientBanner
      {...{
        title: "相談会の予約を受け付けています",
        description: "導入前の疑問を、担当者に直接ご相談いただけます。",
        colors: ["#13536a", "#26735c"],
        href,
        ctaLabel: "相談日を選ぶ",
      }}
    />
  );
}

export { GradientBanner };
export { GradientBannerExample as Example };
