"use client";

import { type ReactNode, type ComponentProps } from "react";
import { Sun, TreePine, Snowflake } from "lucide-react";

/**
 * 正月・初売り / バレンタイン / 春・新生活 / ゴールデンウィーク / 夏 / 秋・紅葉 / ハロウィン / ブラックフライデー / クリスマス / 年末
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <NewYearBannerExample />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type BannerBaseProps = {
  title: string;
  description?: string;
  label?: string;
  href?: string;
  ctaLabel?: string;
  className?: string;
};

type SeasonalProps = BannerBaseProps & {
  href: string;
  ctaLabel: string;
  period?: string;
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

function NewYearBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative grid min-h-44 overflow-hidden border-y border-[#b99b61] bg-[#f7f1e5] px-5 py-6 text-[#382d1c] sm:grid-cols-[1fr_auto] sm:items-center sm:px-9 ${className}`}
    >
      <div
        className="absolute -right-7 -top-10 size-40 rounded-full bg-[#b53d32]"
        aria-hidden="true"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 140 90"
        className="absolute right-8 top-8 hidden h-20 w-32 sm:block"
      >
        <path d="M8 76 70 10l62 66H8Z" fill="#f7f1e5" />
        <path d="m50 31 20-21 20 21-12-4-8 6-8-6-12 4Z" fill="#b53d32" />
      </svg>
      <div className="relative">
        <p className="text-xs font-semibold text-[#906d35]">{period ?? "新春のごあいさつ"}</p>
        <h2 className="mt-2 font-serif text-2xl font-medium">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-[#66583f]">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="relative w-fit border-[#70542d]" />
    </BannerFrame>
  );
}

function ValentineBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`grid gap-5 overflow-hidden bg-[#f6e5e2] px-5 py-6 text-[#542d31] sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div className="flex items-center gap-4">
        <svg aria-hidden="true" viewBox="0 0 64 64" className="size-14 shrink-0">
          <path d="M32 55 8 32C-3 18 17 3 32 19 47 3 67 18 56 32L32 55Z" fill="#ad4e57" />
          <path
            d="M17 31c4-7 8-9 13-10"
            fill="none"
            stroke="#f8d7d5"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
        <div>
          <p className="text-xs font-semibold text-[#8e4b52]">{period ?? "季節の贈りもの"}</p>
          <h2 className="mt-1 text-xl font-semibold">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6">{description}</p>}
        </div>
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#77383f]" />
    </BannerFrame>
  );
}

function SpringBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative overflow-hidden bg-[#f1f4e9] px-5 py-6 text-[#324434] sm:px-8 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 120 80"
        className="absolute right-4 top-2 h-20 w-28 opacity-80"
      >
        <path
          d="M20 64c28-8 42-22 72-50M46 46c-2-18-11-25-22-27 0 14 7 24 22 27Zm18-15c2-17 12-24 25-24-1 13-10 23-25 24Zm-8 18c13-12 26-12 37-5-9 9-21 11-37 5Z"
          fill="#cdd8b9"
          stroke="#79916e"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <div className="relative max-w-2xl">
        <p className="text-xs font-semibold text-[#647c55]">{period ?? "春の新生活"}</p>
        <h2 className="mt-1 text-2xl font-semibold">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6">{description}</p>}
        <BannerAction href={href} label={ctaLabel} className="mt-4 border-[#566e4d]" />
      </div>
    </BannerFrame>
  );
}

function GoldenWeekBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`grid gap-5 border-y-4 border-[#e2a63b] bg-[#fff4d9] px-5 py-6 text-[#3c3628] sm:grid-cols-[auto_1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div
        aria-hidden="true"
        className="grid size-14 place-items-center rounded-full border-2 border-[#d79728] text-[#a56920]"
      >
        <Sun className="size-7" />
      </div>
      <div>
        <p className="text-xs font-semibold text-[#94621d]">{period ?? "ゴールデンウィーク"}</p>
        <h2 className="mt-1 text-xl font-bold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#8b5b1d]" />
    </BannerFrame>
  );
}

function SummerBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative overflow-hidden bg-[#126c82] px-5 py-7 text-white sm:px-9 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-10 size-48 rounded-full border-[18px] border-[#e6bc55]/90"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 180 60"
        className="absolute bottom-0 right-0 h-14 w-40 text-[#6bb7be]"
      >
        <path d="M0 25c22-25 44 25 66 0s44 25 66 0 34 8 48 0v35H0Z" fill="currentColor" />
      </svg>
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#bfe7e5]">{period ?? "夏季限定"}</p>
          <h2 className="mt-2 text-2xl font-semibold">{title}</h2>
          {description && (
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/85">{description}</p>
          )}
        </div>
        <BannerAction
          href={href}
          label={ctaLabel}
          className="border-white text-white hover:bg-white/10"
        />
      </div>
    </BannerFrame>
  );
}

function AutumnBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative grid gap-4 overflow-hidden bg-[#eee4d6] px-5 py-6 text-[#4b3026] sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div className="absolute right-5 top-0 flex gap-2 opacity-70" aria-hidden="true">
        <span className="mt-5 h-16 w-8 rotate-[-24deg] rounded-[100%_0_100%_0] bg-[#a84a31]" />
        <span className="mt-2 h-14 w-7 rotate-[20deg] rounded-[100%_0_100%_0] bg-[#c07a35]" />
        <span className="mt-8 h-12 w-6 rotate-[45deg] rounded-[100%_0_100%_0] bg-[#7b4932]" />
      </div>
      <div className="relative">
        <p className="text-xs font-semibold text-[#89553a]">{period ?? "秋の特集"}</p>
        <h2 className="mt-1 font-serif text-2xl font-medium">{title}</h2>
        {description && <p className="mt-2 max-w-2xl text-sm leading-6">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="relative border-[#704631]" />
    </BannerFrame>
  );
}

function HalloweenBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative overflow-hidden bg-[#352344] px-5 py-6 text-white sm:px-8 ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 80 80" className="absolute right-6 top-5 size-16">
        <path
          d="M40 9c-6-7-15-7-18 1-10-3-17 4-15 13C0 30 4 40 12 43c-2 10 5 17 15 15 4 9 15 10 20 2 10 2 17-6 14-15 8-6 8-17-1-22 3-9-5-17-15-14-1-3-3-4-5 0Z"
          fill="#ed9143"
        />
        <path
          d="m24 31 8 3-7 3m22-6-8 3 7 3m-13 9 7-2"
          fill="none"
          stroke="#38263b"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>
      <div className="relative max-w-2xl">
        <p className="text-xs font-semibold text-[#f4c484]">{period ?? "10月限定"}</p>
        <h2 className="mt-1 text-2xl font-bold">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-white/80">{description}</p>}
        <BannerAction
          href={href}
          label={ctaLabel}
          className="mt-4 border-[#ffd39a] text-white hover:bg-white/10"
        />
      </div>
    </BannerFrame>
  );
}

function BlackFridayBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`grid gap-5 border-2 border-black bg-black px-5 py-6 text-white sm:grid-cols-[1fr_auto_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-bold tracking-wide text-[#f2cb69]">BLACK FRIDAY　{period}</p>
        <h2 className="mt-1 text-xl font-black">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-300">{description}</p>}
      </div>
      <p className="text-4xl font-black leading-none text-[#f2cb69]">
        特別
        <br className="hidden sm:block" />
        <span className="text-base font-bold">価格</span>
      </p>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="border-white text-white hover:bg-white/10"
      />
    </BannerFrame>
  );
}

function ChristmasBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`relative flex flex-col gap-4 overflow-hidden bg-[#194a3a] px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div
        className="absolute right-8 top-0 hidden h-28 w-px bg-[#d7bf7d] sm:block"
        aria-hidden="true"
      />
      <TreePine
        aria-hidden="true"
        className="absolute right-5 top-3 hidden size-16 text-[#d7bf7d] sm:block"
      />
      <div>
        <p className="text-xs font-semibold text-[#e4d7ac]">{period ?? "冬の贈りもの"}</p>
        <h2 className="mt-1 font-serif text-2xl">{title}</h2>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/85">{description}</p>
        )}
      </div>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="border-[#e4d7ac] text-white hover:bg-white/10"
      />
    </BannerFrame>
  );
}

function YearEndBanner({
  title,
  description,
  period,
  href,
  ctaLabel,
  className = "",
}: SeasonalProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border-y border-[#8c7561] bg-[#f2eee8] px-5 py-6 text-[#3e352d] sm:grid-cols-[auto_1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div className="flex size-12 items-center justify-center border border-[#8c7561] text-[#755b47]">
        <Snowflake aria-hidden="true" className="size-6" />
      </div>
      <div>
        <p className="text-xs font-semibold text-[#755b47]">{period ?? "年末のご案内"}</p>
        <h2 className="mt-1 text-xl font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#62584e]">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#665342]" />
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

export { NewYearBanner };
export { ValentineBanner };
export { SpringBanner };
export { GoldenWeekBanner };
export { SummerBanner };
export { AutumnBanner };
export { HalloweenBanner };
export { BlackFridayBanner };
export { ChristmasBanner };
export { YearEndBanner };
export function NewYearBannerExample() {
  return (
    <NewYearBanner
      {...{
        title: "新しい一年の始まりに",
        description: "初売りは1月2日午前10時から。福袋は数量限定です。",
        period: "新春初売り",
        href,
        ctaLabel: "初売りを見る",
      }}
    />
  );
}
export function ValentineBannerExample() {
  return (
    <ValentineBanner
      {...{
        title: "気持ちを包む、冬のチョコレート",
        description: "店頭で一粒からお選びいただけます。",
        period: "2月14日まで",
        href,
        ctaLabel: "商品を見る",
      }}
    />
  );
}
export function SpringBannerExample() {
  return (
    <SpringBanner
      {...{
        title: "新生活の道具を揃える",
        description: "毎日の台所で使いやすい道具を集めました。",
        period: "春の特集",
        href,
        ctaLabel: "特集を見る",
      }}
    />
  );
}
export function GoldenWeekBannerExample() {
  return (
    <GoldenWeekBanner
      {...{
        title: "連休は工房で木工体験",
        description: "親子で参加できる半日のワークショップです。",
        period: "5月3日〜5日",
        href,
        ctaLabel: "空席を見る",
      }}
    />
  );
}
export function SummerBannerExample() {
  return (
    <SummerBanner
      {...{
        title: "夏の海辺で、ゆっくり過ごす",
        description: "海水浴場まで徒歩5分。夕食は地元の魚をご用意します。",
        period: "夏の宿泊プラン",
        href,
        ctaLabel: "プランを見る",
      }}
    />
  );
}
export function AutumnBannerExample() {
  return (
    <AutumnBanner
      {...{
        title: "山の色づきを訪ねる旅",
        description: "紅葉の見ごろと、周辺の散策路をご紹介します。",
        period: "秋の観光案内",
        href,
        ctaLabel: "見どころを見る",
      }}
    />
  );
}
export function HalloweenBannerExample() {
  return (
    <HalloweenBanner
      {...{
        title: "秋の夜の館内イベント",
        description: "仮装をしなくてもご参加いただけます。",
        period: "10月31日開催",
        href,
        ctaLabel: "イベント詳細",
      }}
    />
  );
}
export function BlackFridayBannerExample() {
  return (
    <BlackFridayBanner
      {...{
        title: "対象の生活家電を特別価格で",
        description: "在庫限りのため、商品ごとに終了時期が異なります。",
        period: "11月27日〜29日",
        href,
        ctaLabel: "対象商品",
      }}
    />
  );
}
export function ChristmasBannerExample() {
  return (
    <ChristmasBanner
      {...{
        title: "冬の食卓を彩る予約ケーキ",
        description: "店頭受け取りの日時を選んでご予約ください。",
        period: "クリスマス予約",
        href,
        ctaLabel: "ケーキを選ぶ",
      }}
    />
  );
}
export function YearEndBannerExample() {
  return (
    <YearEndBanner
      {...{
        title: "年末年始の営業日について",
        description: "12月30日から1月3日まで休業いたします。",
        period: "2026–2027",
        href,
        ctaLabel: "営業日を見る",
      }}
    />
  );
}
