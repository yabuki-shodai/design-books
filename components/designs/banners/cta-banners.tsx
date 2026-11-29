"use client";

import { type ReactNode, type ComponentProps } from "react";
import { ArrowDownToLine, CalendarDays, UsersRound, Headphones, MessageCircle } from "lucide-react";

/**
 * お問い合わせ / 資料ダウンロード / 会員登録 / アプリダウンロード / 予約 / プラン変更 / 会員サービス / デモ申し込み / 無料相談
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <ContactBannerExample />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type BannerBaseProps = {
  title: string;
  description?: string;
  label?: string;
  href?: string;
  ctaLabel?: string;
  className?: string;
};

type CtaProps = BannerBaseProps & {
  href: string;
  ctaLabel: string;
  secondaryLabel?: string;
  secondaryHref?: string;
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

function ContactBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`grid gap-5 border border-[#b8c8dc] bg-[#f1f5fa] px-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#395979]">ご相談・お問い合わせ</p>
        <h2 className="mt-1 text-xl font-semibold text-[#1d3550]">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-[#4d6276]">{description}</p>}
      </div>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="border-[#254766] bg-[#254766] text-white hover:bg-[#1c3956]"
      />
    </BannerFrame>
  );
}

function DownloadBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-5 border border-neutral-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7 ${className}`}
    >
      <div className="flex items-center gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center bg-[#e8eee6] text-[#345443]">
          <ArrowDownToLine aria-hidden="true" className="size-6" />
        </div>
        <div>
          <p className="text-xs font-semibold text-[#49634d]">製品資料・導入ガイド</p>
          <h2 className="mt-1 text-lg font-semibold text-neutral-950">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
        </div>
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#425a47] text-[#344c39]" />
    </BannerFrame>
  );
}

function SignupBanner({
  title,
  description,
  href,
  ctaLabel,
  secondaryLabel,
  secondaryHref,
  className = "",
}: CtaProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-5 bg-[#17473e] px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#c5dfd3]">登録は無料です</p>
        <h2 className="mt-1 text-xl font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-white/80">{description}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <BannerAction
          href={href}
          label={ctaLabel}
          className="border-white bg-white text-[#17473e] hover:bg-[#edf5f0]"
        />
        {secondaryLabel && secondaryHref && (
          <a
            href={secondaryHref}
            className="min-h-11 inline-flex items-center text-sm underline underline-offset-4"
          >
            {secondaryLabel}
          </a>
        )}
      </div>
    </BannerFrame>
  );
}

function AppDownloadBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`grid gap-5 overflow-hidden border border-neutral-200 bg-[#f4f1e9] sm:grid-cols-[1fr_auto] sm:items-center ${className}`}
    >
      <div className="px-5 py-6 sm:px-8">
        <p className="text-xs font-semibold text-[#6a5938]">公式アプリ</p>
        <h2 className="mt-1 text-xl font-semibold text-neutral-950">{title}</h2>
        {description && (
          <p className="mt-1 max-w-2xl text-sm leading-6 text-neutral-700">{description}</p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <BannerAction
            href={href}
            label={ctaLabel}
            className="border-neutral-800 bg-neutral-900 text-white hover:bg-neutral-800"
          />
          <span className="text-xs text-neutral-600">iOS / Android 対応</span>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="hidden h-full min-h-44 w-40 items-end justify-center border-l border-[#d9d1bd] bg-[#e8e2d2] pt-5 sm:flex"
      >
        <div className="flex h-40 w-20 items-center justify-center rounded-t-[1.25rem] border-[5px] border-neutral-800 bg-white text-center text-xs font-semibold leading-4 text-[#48634f]">
          予約・
          <br />
          お知らせ
        </div>
      </div>
    </BannerFrame>
  );
}

function ReservationBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`grid gap-5 border-t-4 border-[#356b5b] bg-[#edf3ee] p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7 ${className}`}
    >
      <div>
        <p className="flex items-center gap-2 text-xs font-semibold text-[#356b5b]">
          <CalendarDays aria-hidden="true" className="size-4" />
          来店・利用予約
        </p>
        <h2 className="mt-1 text-xl font-semibold text-[#233f35]">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#52665d]">{description}</p>}
      </div>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="border-[#356b5b] bg-[#356b5b] text-white hover:bg-[#285749]"
      />
    </BannerFrame>
  );
}

function UpgradeBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`relative overflow-hidden bg-[#172f49] px-5 py-6 text-white sm:px-8 ${className}`}
    >
      <div
        className="absolute inset-y-0 right-0 w-1/3 -skew-x-12 bg-[#284968]"
        aria-hidden="true"
      />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#b8d4ed]">プランのご案内</p>
          <h2 className="mt-1 text-xl font-semibold">{title}</h2>
          {description && (
            <p className="mt-1 max-w-2xl text-sm leading-6 text-white/80">{description}</p>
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

function MembershipBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`grid gap-5 border border-[#d7c89b] bg-[#f8f5eb] p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-7 ${className}`}
    >
      <UsersRound aria-hidden="true" className="size-8 text-[#89723c]" />
      <div>
        <p className="text-xs font-semibold text-[#796534]">会員プログラム</p>
        <h2 className="mt-1 font-serif text-xl font-medium text-[#433a27]">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#655b43]">{description}</p>}
      </div>
      <BannerAction href={href} label={ctaLabel} className="border-[#796534] text-[#514525]" />
    </BannerFrame>
  );
}

function DemoRequestBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`flex flex-col gap-5 border border-neutral-200 bg-white px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="mt-1 grid size-10 shrink-0 place-items-center bg-[#e8f0f4] text-[#31576d]">
          <Headphones aria-hidden="true" className="size-5" />
        </div>
        <div>
          <p className="text-xs font-semibold text-[#31576d]">画面を見ながらご案内します</p>
          <h2 className="mt-1 text-xl font-semibold text-neutral-950">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
        </div>
      </div>
      <BannerAction
        href={href}
        label={ctaLabel}
        className="border-[#31576d] bg-[#31576d] text-white hover:bg-[#24475b]"
      />
    </BannerFrame>
  );
}

function ConsultationBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame
      className={`grid gap-5 bg-[#f5eee4] px-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#8a5e3d]">初回相談は無料</p>
        <h2 className="mt-1 text-xl font-semibold text-[#3f3127]">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#665647]">{description}</p>}
      </div>
      <div className="flex items-center gap-3">
        <MessageCircle aria-hidden="true" className="hidden size-5 text-[#8a5e3d] sm:block" />
        <BannerAction href={href} label={ctaLabel} className="border-[#76513a] text-[#573c2d]" />
      </div>
    </BannerFrame>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

export { ContactBanner };
export { DownloadBanner };
export { SignupBanner };
export { AppDownloadBanner };
export { ReservationBanner };
export { UpgradeBanner };
export { MembershipBanner };
export { DemoRequestBanner };
export { ConsultationBanner };
export function ContactBannerExample() {
  return (
    <ContactBanner
      {...{
        title: "導入前のご質問に担当者がお答えします",
        description: "利用人数や運用方法が決まっていない段階でもご相談いただけます。",
        href,
        ctaLabel: "お問い合わせ",
      }}
    />
  );
}
export function DocumentBannerExample() {
  return (
    <DownloadBanner
      {...{
        title: "サービス内容と料金を一冊にまとめました",
        description: "機能一覧、導入手順、サポート体制をご覧いただけます。",
        href,
        ctaLabel: "資料をダウンロード",
      }}
    />
  );
}
export function SignupBannerExample() {
  return (
    <SignupBanner
      {...{
        title: "登録して、注文履歴をまとめて管理",
        description: "会員登録後に購入手続きを短縮できます。",
        href,
        ctaLabel: "無料で登録",
        secondaryLabel: "利用条件",
        secondaryHref: "/categories/banner",
      }}
    />
  );
}
export function AppDownloadBannerExample() {
  return (
    <AppDownloadBanner
      {...{
        title: "予約確認とお知らせをアプリで",
        description: "来店前日の通知や、予約内容の変更をスマートフォンで確認できます。",
        href,
        ctaLabel: "アプリの詳細",
      }}
    />
  );
}
export function ReservationBannerExample() {
  return (
    <ReservationBanner
      {...{
        title: "ご希望の日時を選んで来店予約",
        description: "予約の変更やキャンセルは前日まで受け付けています。",
        href,
        ctaLabel: "日時を選ぶ",
      }}
    />
  );
}
export function UpgradeBannerExample() {
  return (
    <UpgradeBanner
      {...{
        title: "利用人数が増えたらプランを見直せます",
        description: "変更前に料金と各プランの機能をご確認ください。",
        href,
        ctaLabel: "プランを比較",
      }}
    />
  );
}
export function MembershipBannerExample() {
  return (
    <MembershipBanner
      {...{
        title: "会員限定の修理相談をご利用いただけます",
        description: "購入後のメンテナンスや部品交換についてご相談ください。",
        href,
        ctaLabel: "会員サービス",
      }}
    />
  );
}
export function DemoRequestBannerExample() {
  return (
    <DemoRequestBanner
      {...{
        title: "実際の画面を見ながら相談できます",
        description: "担当者が基本操作と導入までの流れをご説明します。",
        href,
        ctaLabel: "デモを予約",
      }}
    />
  );
}
export function ConsultationBannerExample() {
  return (
    <ConsultationBanner
      {...{
        title: "住まいづくりの資金計画を相談",
        description: "土地や間取りが決まる前でも、予算の考え方をご案内します。",
        href,
        ctaLabel: "相談日を選ぶ",
      }}
    />
  );
}
