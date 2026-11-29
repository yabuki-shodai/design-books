"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 横長 / 縦長 / 正方形 / レクタングル / 帯状 / フローティング / 上部固定 / 下部固定 / サイドバー / 記事内誘導
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <HorizontalBannerExample />。部品・型・サンプルデータはこのファイル内に同梱。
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

function HorizontalBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border border-neutral-200 bg-[#eff3f6] p-5 sm:grid-cols-[1fr_auto] sm:items-center ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#345b75]">横長 1200 × 300</p>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#345b75]" />
    </BannerFrame>
  );
}

function VerticalBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <BannerFrame
      className={`mx-auto flex min-h-[360px] max-w-xs flex-col justify-between border border-neutral-200 bg-[#f8f5ee] p-6 text-center ${className}`}
    >
      <div>
        <div aria-hidden="true" className="mx-auto mb-5 h-1 w-12 bg-[#a24f36]" />
        <p className="text-xs font-semibold text-[#78503c]">縦長バナー</p>
        <h2 className="mt-3 text-2xl font-semibold leading-relaxed">{title}</h2>
        {description && <p className="mt-3 text-sm leading-6 text-neutral-700">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="mx-auto border-[#78503c]" />
    </BannerFrame>
  );
}

function SquareBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <BannerFrame
      className={`mx-auto flex aspect-square max-w-sm flex-col items-start justify-between border border-[#d5c79e] bg-[#f2eddc] p-6 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#806d3a]">正方形 300 × 300</p>
        <h2 className="mt-3 text-2xl font-semibold leading-tight text-[#332f22]">{title}</h2>
        {description && <p className="mt-3 text-sm leading-6 text-[#57513f]">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#706038]" />
    </BannerFrame>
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

function StripBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <BannerFrame
      className={`flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-[#dbc76f] bg-[#fff9d8] px-5 py-3 text-[#3c3822] ${className}`}
    >
      <span className="shrink-0 bg-[#6b5c20] px-2 py-1 text-xs font-bold text-white">ご案内</span>
      <h2 className="min-w-0 flex-1 text-sm font-semibold leading-6 sm:text-base">
        {title}
        {description && <span className="ml-2 font-normal text-neutral-700">{description}</span>}
      </h2>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="min-h-9 border-[#6b5c20] px-3 py-1 text-xs"
      />
    </BannerFrame>
  );
}

function FloatingBanner({
  title,
  description,
  href,
  ctaLabel,
  placement = "fixed",
  className = "",
}: ShapeProps) {
  const position =
    placement === "fixed"
      ? "fixed bottom-5 right-5 z-20 max-w-[min(24rem,calc(100vw-2rem))]"
      : "ml-auto max-w-sm";
  return (
    <aside className={`${position} border border-neutral-200 bg-white p-4 shadow-lg ${className}`}>
      <p className="text-xs font-semibold text-[#38624e]">ご案内</p>
      <h2 className="mt-1 text-base font-semibold">{title}</h2>
      {description && <p className="mt-1 text-sm leading-5 text-neutral-600">{description}</p>}
      <a href={href} className="mt-3 inline-block text-sm font-medium underline underline-offset-4">
        {ctaLabel} →
      </a>
    </aside>
  );
}

function StickyTopBanner({
  title,
  description,
  href,
  ctaLabel,
  placement = "fixed",
  className = "",
}: ShapeProps) {
  const position = placement === "fixed" ? "fixed inset-x-0 top-0 z-20" : "";
  return (
    <aside
      className={`${position} border-b border-[#c8d6d2] bg-[#eaf2ef] px-4 py-3 text-[#1e4037] ${className}`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="text-xs font-bold">お知らせ</span>
          <div>
            <h2 className="text-sm font-semibold">{title}</h2>
            {description && <p className="text-xs leading-5 text-[#506b62]">{description}</p>}
          </div>
        </div>
        <a href={href} className="shrink-0 text-sm font-semibold underline underline-offset-4">
          {ctaLabel}
        </a>
      </div>
    </aside>
  );
}

function StickyBottomBanner({
  title,
  description,
  href,
  ctaLabel,
  placement = "fixed",
  className = "",
}: ShapeProps) {
  const position = placement === "fixed" ? "fixed inset-x-0 bottom-0 z-20" : "";
  return (
    <aside
      className={`${position} border-t border-neutral-300 bg-white/95 px-4 py-3 shadow-[0_-3px_14px_rgb(0_0_0/0.08)] [padding-bottom:max(.75rem,env(safe-area-inset-bottom))] ${className}`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold">{title}</h2>
          {description && <p className="text-xs leading-5 text-neutral-600">{description}</p>}
        </div>
        <BannerAction
          href={href}
          label={ctaLabel}
          className="border-[#2e5147] bg-[#2e5147] text-white hover:bg-[#23443b]"
        />
      </div>
    </aside>
  );
}

function SidebarBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <aside className={`w-full max-w-sm border-l-4 border-[#596f82] bg-[#f0f3f5] p-5 ${className}`}>
      <p className="text-xs font-semibold text-[#465e73]">SIDEBAR</p>
      <h2 className="mt-2 text-lg font-semibold leading-snug">{title}</h2>
      {description && <p className="mt-2 text-sm leading-6 text-neutral-600">{description}</p>}
      <a
        href={href}
        className="mt-4 inline-block text-sm font-semibold text-[#375a73] underline underline-offset-4"
      >
        {ctaLabel} →
      </a>
    </aside>
  );
}

function InlineBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <aside
      className={`my-8 grid gap-4 border-y-2 border-[#bec6cf] py-5 sm:grid-cols-[1fr_auto] sm:items-center ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#516579]">関連記事</p>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
        {description && (
          <p className="mt-1 max-w-3xl text-sm leading-6 text-neutral-600">{description}</p>
        )}
      </div>
      <a
        href={href}
        className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#284763] underline underline-offset-4"
      >
        {ctaLabel}
        <span aria-hidden="true">→</span>
      </a>
    </aside>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

export { HorizontalBanner };
export { VerticalBanner };
export { SquareBanner };
export { RectangleBanner };
export { StripBanner };
export { FloatingBanner };
export { StickyTopBanner };
export { StickyBottomBanner };
export { SidebarBanner };
export { InlineBanner };
export function HorizontalBannerExample() {
  return (
    <HorizontalBanner
      {...{
        title: "法人向け窓口の受付時間が変わります",
        description: "平日の電話受付を18時まで延長します。",
        href,
        ctaLabel: "受付時間",
      }}
    />
  );
}
export function VerticalBannerExample() {
  return (
    <VerticalBanner
      {...{
        title: "読みたい本と出会う夏",
        description: "スタッフが選んだ新刊と定番の本を集めました。",
        href,
        ctaLabel: "特集を見る",
      }}
    />
  );
}
export function SquareBannerExample() {
  return (
    <SquareBanner
      {...{
        title: "季節の果実を、産地から。",
        description: "収穫時期に合わせて農園から直送します。",
        href,
        ctaLabel: "入荷予定を見る",
      }}
    />
  );
}
export function RectangleBannerExample() {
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
export function StripBannerExample() {
  return (
    <StripBanner
      {...{
        title: "配送料の改定について",
        description: "7月1日受付分より新料金を適用します。",
        href,
        ctaLabel: "詳細",
      }}
    />
  );
}
export function FloatingBannerExample() {
  return (
    <FloatingBanner
      {...{
        title: "空き区画の見学を受付中",
        description: "現地で設備や周辺環境をご案内します。",
        href,
        ctaLabel: "見学予約",
        placement: "fixed",
      }}
    />
  );
}
export function StickyTopBannerExample() {
  return (
    <StickyTopBanner
      {...{
        title: "棚卸しに伴う出荷休止のお知らせ",
        description: "6月28日は出荷を休止します。",
        href,
        ctaLabel: "詳細",
        placement: "fixed",
      }}
    />
  );
}
export function StickyBottomBannerExample() {
  return (
    <StickyBottomBanner
      {...{
        title: "ウェブ相談の予約枠があります",
        description: "平日夜の相談もお選びいただけます。",
        href,
        ctaLabel: "予約へ",
        placement: "fixed",
      }}
    />
  );
}
export function SidebarBannerExample() {
  return (
    <SidebarBanner
      {...{
        title: "お住まいの地域の配送日数",
        description: "郵便番号から目安をお調べいただけます。",
        href,
        ctaLabel: "配送日数を調べる",
      }}
    />
  );
}
export function ArticleBannerExample() {
  return (
    <InlineBanner
      {...{
        title: "初めての方へ、注文からお届けまで",
        description: "支払い方法や返品の条件もまとめています。",
        href,
        ctaLabel: "ご利用ガイドを読む",
      }}
    />
  );
}
