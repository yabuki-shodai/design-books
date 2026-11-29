"use client";

import { type ReactNode, type ComponentProps } from "react";
import Image from "next/image";
import { BookOpen } from "lucide-react";

/**
 * 基本 / 中央配置 / 写真と文章 / 枠線 / アイコン付き / 画像付き / 全面写真 / グラデーション / ダークカラー / ミニマル
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 使用例: <SimpleBannerExample />。部品・型・サンプルデータはこのファイル内に同梱。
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

function SimpleBanner(props: BannerBaseProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-4 border-y border-neutral-200 py-5 sm:flex-row sm:items-center sm:justify-between ${props.className ?? ""}`}
    >
      <BannerCopy {...props} />
      <BannerCallToAction {...props} className="border-neutral-700 text-neutral-800" />
    </BannerFrame>
  );
}

function CenteredBanner(props: BannerBaseProps) {
  return (
    <BannerFrame
      className={`bg-sky-50 px-6 py-8 text-center text-sky-950 sm:px-10 ${props.className ?? ""}`}
    >
      <div className="mx-auto max-w-2xl">
        <BannerCopy
          {...props}
          titleClassName="text-xl sm:text-2xl"
          descriptionClassName="text-sky-900/80"
        />
        <BannerCallToAction {...props} className="mt-5 border-sky-800" />
      </div>
    </BannerFrame>
  );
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

function IconBanner(
  props: BannerBaseProps & {
    icon: ReactNode;
  },
) {
  return (
    <BannerFrame
      className={`flex items-start gap-4 border border-emerald-200 bg-emerald-50 p-5 text-emerald-950 ${props.className ?? ""}`}
    >
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-emerald-800"
      >
        {props.icon}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <BannerCopy {...props} descriptionClassName="text-emerald-900/80" />
        <BannerCallToAction {...props} className="border-emerald-800" />
      </div>
    </BannerFrame>
  );
}

function ImageBanner(props: BannerBaseProps & BannerImageProps) {
  return (
    <BannerFrame
      className={`grid overflow-hidden bg-neutral-100 sm:grid-cols-[220px_1fr] ${props.className ?? ""}`}
    >
      <BannerPicture {...props} className="min-h-40 sm:min-h-48" />
      <div className="flex flex-col items-start justify-center p-5 sm:p-7">
        <BannerCopy {...props} />
        <BannerCallToAction {...props} className="mt-4 border-neutral-800" />
      </div>
    </BannerFrame>
  );
}

function FullImageBanner(
  props: BannerBaseProps &
    BannerImageProps & {
      overlayOpacity?: number;
    },
) {
  return (
    <BannerFrame
      className={`relative isolate flex min-h-64 items-end overflow-hidden bg-neutral-900 text-white ${props.className ?? ""}`}
    >
      <BannerPicture {...props} className="absolute inset-0 -z-20" />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/40 to-transparent"
        style={{ opacity: props.overlayOpacity ?? 1 }}
      />
      <div className="max-w-2xl p-6 sm:p-9">
        <BannerCopy {...props} descriptionClassName="text-white/85" />
        <BannerCallToAction {...props} className="mt-4 border-white text-white hover:bg-white/10" />
      </div>
    </BannerFrame>
  );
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

function DarkBanner(props: BannerBaseProps) {
  return (
    <BannerFrame
      className={`grid gap-5 border-l-8 border-amber-400 bg-neutral-950 px-5 py-6 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${props.className ?? ""}`}
    >
      <BannerCopy {...props} descriptionClassName="text-neutral-300" />
      <BannerCallToAction {...props} className="border-white text-white hover:bg-white/10" />
    </BannerFrame>
  );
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

export { SimpleBanner };
export { CenteredBanner };
export { SplitBanner };
export { OutlineBanner };
export { IconBanner };
export { ImageBanner };
export { FullImageBanner };
export { GradientBanner };
export { DarkBanner };
export { MinimalBanner };
export function SimpleBannerExample() {
  return (
    <SimpleBanner
      {...{
        title: "配送方法の変更について",
        description: "来月より、一部地域のお届け日数が変わります。",
        href,
        ctaLabel: "対象地域を見る",
      }}
    />
  );
}
export function CenteredBannerExample() {
  return (
    <CenteredBanner
      {...{
        title: "地域の清掃活動に参加しませんか",
        description: "次回は土曜日の午前9時から、駅前広場で行います。",
        href,
        ctaLabel: "開催日程を見る",
      }}
    />
  );
}
export function SplitBannerExample() {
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
export function OutlineBannerExample() {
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
export function IconBannerExample() {
  return (
    <IconBanner
      {...{
        title: "請求書をオンラインで確認できます",
        description: "郵送を待たずに、マイページからPDFをダウンロードできます。",
        icon: <BookOpen aria-hidden="true" className="size-5" />,
        href,
        ctaLabel: "確認方法を見る",
      }}
    />
  );
}
export function ImageBannerExample() {
  return (
    <ImageBanner
      {...{
        title: "木の家具を長く使うために",
        description: "季節ごとのお手入れ方法をまとめました。",
        imageSrc:
          "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/house.jpg",
        imageAlt: "庭に面した木造住宅",
        href,
        ctaLabel: "手入れの方法",
      }}
    />
  );
}
export function FullImageBannerExample() {
  return (
    <FullImageBanner
      {...{
        title: "窓辺で過ごす、静かな午後",
        description: "庭を眺めながら、ゆっくりとお茶を楽しむ客室です。",
        imageSrc:
          "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/shoji-room.jpg",
        imageAlt: "庭を望む和室",
        imagePosition: "center 55%",
        href,
        ctaLabel: "客室を見る",
      }}
    />
  );
}
export function GradientBannerExample() {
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
export function DarkBannerExample() {
  return (
    <DarkBanner
      {...{
        title: "安全への取り組みを公開しました",
        description: "製品の品質管理と情報保護に関する方針をご覧いただけます。",
        href,
        ctaLabel: "取り組みを見る",
      }}
    />
  );
}
export function MinimalBannerExample() {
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
