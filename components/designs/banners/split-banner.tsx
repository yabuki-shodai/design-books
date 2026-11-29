"use client";

import { type ReactNode, type ComponentProps } from "react";
import Image from "next/image";

/**
 * 写真と文章
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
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

type BannerImageProps = {
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
};

function BannerPicture({
  imageSrc,
  imageAlt,
  imagePosition = "center",
  className = "",
}: BannerImageProps & {
  className?: string;
}) {
  return (
    <div className={`relative isolate overflow-hidden ${className}`}>
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, 40vw"
        className="object-cover"
        style={{ objectPosition: imagePosition }}
        unoptimized
      />
    </div>
  );
}

function SplitBanner(
  props: BannerBaseProps &
    BannerImageProps & {
      reverse?: boolean;
    },
) {
  const order = props.reverse ? "sm:[&>div:first-child]:order-2" : "";
  return (
    <BannerFrame
      className={`grid overflow-hidden border border-neutral-200 bg-white sm:grid-cols-[1.1fr_.9fr] ${order} ${props.className ?? ""}`}
    >
      <div className="flex flex-col items-start justify-center p-5 sm:p-8">
        <BannerCopy {...props} />
        <BannerCallToAction {...props} className="mt-4 border-neutral-800" />
      </div>
      <BannerPicture {...props} className="min-h-44 sm:min-h-56" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function SplitBannerExample() {
  return (
    <SplitBanner
      {...{
        title: "工場見学を受け付けています",
        description: "製造ラインの見学と、担当者への質問時間をご用意しています。",
        imageSrc:
          "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/factory.jpg",
        imageAlt: "金属部品を加工するプレス設備",
        href,
        ctaLabel: "見学を申し込む",
      }}
    />
  );
}

export { SplitBanner };
export { SplitBannerExample as Example };
