"use client";

import { type ReactNode, type ComponentProps } from "react";
import { ArrowUpRight, FileText, Wrench, CalendarDays, Bell, Clock3 } from "lucide-react";

/**
 * 一般のお知らせ / ニュース / 機能リリース / メンテナンス / イベント開催 / 重要なお知らせ / 利用規約の変更 / 周年記念 / 採用情報 / プレスリリース
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <NoticeBannerExample />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type BannerBaseProps = {
  title: string;
  description?: string;
  label?: string;
  href?: string;
  ctaLabel?: string;
  className?: string;
};

type NoticeProps = BannerBaseProps & {
  date?: string;
  href?: string;
  ctaLabel?: string;
  category?: string;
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

function AnnouncementBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "詳細を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-3 border-y border-neutral-200 py-4 sm:flex-row sm:items-center sm:gap-6 ${className}`}
    >
      <span className="shrink-0 text-sm font-semibold text-neutral-500">お知らせ</span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {date && <time className="text-xs tabular-nums text-neutral-500">{date}</time>}
          <h2 className="text-sm font-medium text-neutral-900 sm:text-base">{title}</h2>
        </div>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
      </div>
      {href && (
        <a
          href={href}
          className="inline-flex min-h-10 items-center gap-2 text-sm font-medium underline underline-offset-4"
        >
          {ctaLabel}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      )}
    </BannerFrame>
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

function NewsBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "記事を読む",
  category = "ニュース",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`grid gap-4 bg-neutral-100 p-5 sm:grid-cols-[100px_1fr_auto] sm:items-center ${className}`}
    >
      <div className="border-r border-neutral-300 pr-3">
        <time className="block text-xs tabular-nums text-neutral-600">{date}</time>
        <span className="mt-2 inline-block text-xs font-semibold text-blue-800">{category}</span>
      </div>
      <div>
        <h2 className="text-base font-semibold leading-snug text-neutral-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
      </div>
      {href && <BannerAction href={href} label={ctaLabel} className="border-neutral-700" />}
    </BannerFrame>
  );
}

function ReleaseBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "変更内容を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border border-blue-200 bg-blue-50 px-5 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center ${className}`}
    >
      <div className="flex size-12 items-center justify-center bg-blue-800 text-white">
        <FileText aria-hidden="true" className="size-5" />
      </div>
      <div>
        <p className="text-xs font-semibold text-blue-800">機能追加　{date}</p>
        <h2 className="mt-1 text-lg font-semibold text-blue-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-blue-900/80">{description}</p>}
      </div>
      {href && (
        <BannerAction href={href} label={ctaLabel} className="border-blue-800 text-blue-950" />
      )}
    </BannerFrame>
  );
}

function MaintenanceBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "詳細を確認",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-4 border-l-4 border-orange-600 bg-orange-50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div className="flex items-start gap-3">
        <Wrench aria-hidden="true" className="mt-1 size-5 shrink-0 text-orange-800" />
        <div>
          <p className="text-xs font-semibold text-orange-900">メンテナンス予定　{date}</p>
          <h2 className="mt-1 text-base font-semibold text-neutral-950">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6 text-neutral-700">{description}</p>}
        </div>
      </div>
      {href && <BannerAction href={href} label={ctaLabel} className="border-orange-900" />}
    </BannerFrame>
  );
}

function EventBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "参加方法を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`grid gap-5 bg-[#163a35] p-5 text-white sm:grid-cols-[130px_1fr_auto] sm:items-center sm:p-7 ${className}`}
    >
      <div className="border-b border-white/30 pb-3 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
        <CalendarDays aria-hidden="true" className="mb-2 size-5 text-[#d5c594]" />
        <p className="text-xs text-white/75">開催日時</p>
        <time className="mt-1 block text-sm font-semibold tabular-nums">{date}</time>
      </div>
      <div>
        <p className="text-xs font-semibold text-[#e4d8b5]">参加無料・オンライン</p>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-white/80">{description}</p>}
      </div>
      {href && (
        <BannerAction
          href={href}
          label={ctaLabel}
          className="border-white text-white hover:bg-white/10"
        />
      )}
    </BannerFrame>
  );
}

function ImportantNoticeBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "対応方法を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border border-red-300 bg-white px-5 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-start ${className}`}
    >
      <span className="flex min-h-8 items-center gap-2 bg-red-700 px-3 text-xs font-bold text-white">
        <Bell aria-hidden="true" className="size-4" />
        重要なお知らせ
      </span>
      <div>
        <h2 className="text-base font-semibold text-neutral-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-700">{description}</p>}
        {date && <time className="mt-2 block text-xs text-neutral-500">{date}</time>}
      </div>
      {href && (
        <a
          href={href}
          className="inline-flex min-h-10 items-center text-sm font-medium text-red-800 underline underline-offset-4"
        >
          {ctaLabel}
        </a>
      )}
    </BannerFrame>
  );
}

function PolicyUpdateBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "改定内容を確認",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-4 border border-stone-300 bg-stone-50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div className="flex items-start gap-3">
        <FileText aria-hidden="true" className="mt-1 size-5 shrink-0 text-stone-700" />
        <div>
          <p className="text-xs font-semibold text-stone-700">規約改定のお知らせ　{date}</p>
          <h2 className="mt-1 text-base font-semibold text-stone-950">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6 text-stone-700">{description}</p>}
        </div>
      </div>
      {href && <BannerAction href={href} label={ctaLabel} className="border-stone-700" />}
    </BannerFrame>
  );
}

function AnniversaryBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "記念企画を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`relative grid gap-5 overflow-hidden border-y border-[#ae8b4c] bg-[#f7f2e7] px-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:px-9 ${className}`}
    >
      <span
        className="absolute right-3 top-2 font-serif text-6xl leading-none text-[#ae8b4c]/20"
        aria-hidden="true"
      >
        十
      </span>
      <div className="relative">
        <p className="text-xs font-semibold tracking-wide text-[#80652f]">{date}</p>
        <h2 className="mt-1 font-serif text-xl font-medium text-[#382f20]">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-[#5e5340]">{description}</p>}
      </div>
      {href && (
        <BannerAction href={href} label={ctaLabel} className="border-[#80652f] text-[#554323]" />
      )}
    </BannerFrame>
  );
}

function RecruitmentBanner({
  title,
  description,
  href,
  ctaLabel = "募集要項を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-4 bg-[#e6f0ed] px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#28624f]">採用情報</p>
        <h2 className="mt-1 text-xl font-semibold text-[#173e32]">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#31594e]">{description}</p>}
      </div>
      {href && (
        <BannerAction href={href} label={ctaLabel} className="border-[#28624f] text-[#173e32]" />
      )}
    </BannerFrame>
  );
}

function PressReleaseBanner({
  title,
  description,
  date,
  href,
  ctaLabel = "発表資料を見る",
  className = "",
}: NoticeProps) {
  return (
    <BannerFrame
      className={`grid gap-4 border border-neutral-200 bg-white p-5 sm:grid-cols-[64px_1fr_auto] sm:items-center ${className}`}
    >
      <div className="flex size-14 items-center justify-center border border-neutral-300 text-neutral-700">
        <Clock3 aria-hidden="true" className="size-5" />
      </div>
      <div>
        <p className="text-xs font-semibold text-neutral-500">PRESS RELEASE　{date}</p>
        <h2 className="mt-1 text-base font-semibold leading-snug text-neutral-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
      </div>
      {href && <BannerAction href={href} label={ctaLabel} className="border-neutral-700" />}
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

export { AnnouncementBanner };
export { NewsBanner };
export { ReleaseBanner };
export { MaintenanceBanner };
export { EventBanner };
export { ImportantNoticeBanner };
export { PolicyUpdateBanner };
export { AnniversaryBanner };
export { RecruitmentBanner };
export { PressReleaseBanner };
export function NoticeBannerExample() {
  return (
    <AnnouncementBanner
      {...{
        title: "会員ページの表示を一部変更しました",
        description: "注文履歴と領収書を同じ画面から確認できます。",
        date: "2026年6月12日",
        href,
        ctaLabel: "変更点",
      }}
    />
  );
}
export function NewsBannerExample() {
  return (
    <NewsBanner
      {...{
        title: "県内3拠点で相談窓口を開設しました",
        description: "予約なしでもご利用いただけます。",
        date: "2026.06.12",
        category: "店舗情報",
        href,
        ctaLabel: "場所を確認",
      }}
    />
  );
}
export function ReleaseBannerExample() {
  return (
    <ReleaseBanner
      {...{
        title: "請求書の一括ダウンロードに対応しました",
        description: "月ごとの請求書をまとめて保存できます。",
        date: "6月12日",
        href,
        ctaLabel: "使い方を見る",
      }}
    />
  );
}
export function MaintenanceBannerExample() {
  return (
    <MaintenanceBanner
      {...{
        title: "一部機能を停止してメンテナンスを行います",
        description: "ログイン中の操作は開始時刻までに保存してください。",
        date: "6月28日（日）2:00〜4:00",
        href,
        ctaLabel: "対象機能",
      }}
    />
  );
}
export function EventBannerExample() {
  return (
    <EventBanner
      {...{
        title: "はじめての木工教室を開催します",
        description: "小さな棚を作りながら、木材と道具の扱い方を学びます。",
        date: "7月18日（土）10:00",
        href,
        ctaLabel: "参加方法",
      }}
    />
  );
}
export function AlertBannerExample() {
  return (
    <ImportantNoticeBanner
      {...{
        title: "一部の配送に遅れが発生しています",
        description: "大雨の影響により、対象地域へのお届けに通常より1〜2日かかる場合があります。",
        date: "2026年6月12日更新",
        href,
        ctaLabel: "対象地域",
      }}
    />
  );
}
export function PolicyUpdateBannerExample() {
  return (
    <PolicyUpdateBanner
      {...{
        title: "プライバシーポリシーを改定します",
        description: "お問い合わせ窓口の案内を更新しました。",
        date: "2026年7月1日適用",
        href,
        ctaLabel: "改定内容",
      }}
    />
  );
}
export function AnniversaryBannerExample() {
  return (
    <AnniversaryBanner
      {...{
        title: "創業30周年を迎えました",
        description: "地域の皆さまへの感謝を込めて、記念展示を開催します。",
        date: "1996 — 2026",
        href,
        ctaLabel: "記念企画",
      }}
    />
  );
}
export function RecruitmentBannerExample() {
  return (
    <RecruitmentBanner
      {...{
        title: "店舗運営スタッフを募集しています",
        description: "地域のお客さまと長く関係を築く仕事です。勤務条件と仕事内容をご確認ください。",
        href,
        ctaLabel: "募集要項",
      }}
    />
  );
}
export function PressReleaseBannerExample() {
  return (
    <PressReleaseBanner
      {...{
        title: "木材の端材を活用した新シリーズを発売",
        description: "製造工程で生じる端材を、日用品として再利用します。",
        date: "2026年6月12日",
        href,
        ctaLabel: "発表内容",
      }}
    />
  );
}
