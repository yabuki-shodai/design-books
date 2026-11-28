import { ArrowDownToLine, CalendarDays, Headphones, MessageCircle, UsersRound } from "lucide-react";
import { BannerAction, BannerFrame, type BannerBaseProps } from "./primitives";

type CtaProps = BannerBaseProps & { href: string; ctaLabel: string; secondaryLabel?: string; secondaryHref?: string };

export function ContactBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame className={`grid gap-5 border border-[#b8c8dc] bg-[#f1f5fa] px-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}>
      <div><p className="text-xs font-semibold text-[#395979]">ご相談・お問い合わせ</p><h2 className="mt-1 text-xl font-semibold text-[#1d3550]">{title}</h2>{description && <p className="mt-2 text-sm leading-6 text-[#4d6276]">{description}</p>}</div><BannerAction href={href} label={ctaLabel} className="border-[#254766] bg-[#254766] text-white hover:bg-[#1c3956]" />
    </BannerFrame>
  );
}

export function DownloadBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame className={`flex flex-col gap-5 border border-neutral-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7 ${className}`}>
      <div className="flex items-center gap-4"><div className="flex size-14 shrink-0 items-center justify-center bg-[#e8eee6] text-[#345443]"><ArrowDownToLine aria-hidden="true" className="size-6" /></div><div><p className="text-xs font-semibold text-[#49634d]">製品資料・導入ガイド</p><h2 className="mt-1 text-lg font-semibold text-neutral-950">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}</div></div><BannerAction href={href} label={ctaLabel} className="border-[#425a47] text-[#344c39]" />
    </BannerFrame>
  );
}

export function SignupBanner({ title, description, href, ctaLabel, secondaryLabel, secondaryHref, className = "" }: CtaProps) {
  return (
    <BannerFrame className={`flex flex-col gap-5 bg-[#17473e] px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}>
      <div><p className="text-xs font-semibold text-[#c5dfd3]">登録は無料です</p><h2 className="mt-1 text-xl font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-white/80">{description}</p>}</div><div className="flex flex-wrap items-center gap-4"><BannerAction href={href} label={ctaLabel} className="border-white bg-white text-[#17473e] hover:bg-[#edf5f0]" />{secondaryLabel && secondaryHref && <a href={secondaryHref} className="min-h-11 inline-flex items-center text-sm underline underline-offset-4">{secondaryLabel}</a>}</div>
    </BannerFrame>
  );
}

export function AppDownloadBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame className={`grid gap-5 overflow-hidden border border-neutral-200 bg-[#f4f1e9] sm:grid-cols-[1fr_auto] sm:items-center ${className}`}>
      <div className="px-5 py-6 sm:px-8"><p className="text-xs font-semibold text-[#6a5938]">公式アプリ</p><h2 className="mt-1 text-xl font-semibold text-neutral-950">{title}</h2>{description && <p className="mt-1 max-w-2xl text-sm leading-6 text-neutral-700">{description}</p>}<div className="mt-4 flex flex-wrap items-center gap-3"><BannerAction href={href} label={ctaLabel} className="border-neutral-800 bg-neutral-900 text-white hover:bg-neutral-800" /><span className="text-xs text-neutral-600">iOS / Android 対応</span></div></div>
      <div aria-hidden="true" className="hidden h-full min-h-44 w-40 items-end justify-center border-l border-[#d9d1bd] bg-[#e8e2d2] pt-5 sm:flex"><div className="flex h-40 w-20 items-center justify-center rounded-t-[1.25rem] border-[5px] border-neutral-800 bg-white text-center text-xs font-semibold leading-4 text-[#48634f]">予約・<br />お知らせ</div></div>
    </BannerFrame>
  );
}

export function ReservationBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame className={`grid gap-5 border-t-4 border-[#356b5b] bg-[#edf3ee] p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7 ${className}`}>
      <div><p className="flex items-center gap-2 text-xs font-semibold text-[#356b5b]"><CalendarDays aria-hidden="true" className="size-4" />来店・利用予約</p><h2 className="mt-1 text-xl font-semibold text-[#233f35]">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-[#52665d]">{description}</p>}</div><BannerAction href={href} label={ctaLabel} className="border-[#356b5b] bg-[#356b5b] text-white hover:bg-[#285749]" />
    </BannerFrame>
  );
}

export function UpgradeBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame className={`relative overflow-hidden bg-[#172f49] px-5 py-6 text-white sm:px-8 ${className}`}>
      <div className="absolute inset-y-0 right-0 w-1/3 -skew-x-12 bg-[#284968]" aria-hidden="true" /><div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-semibold text-[#b8d4ed]">プランのご案内</p><h2 className="mt-1 text-xl font-semibold">{title}</h2>{description && <p className="mt-1 max-w-2xl text-sm leading-6 text-white/80">{description}</p>}</div><BannerAction href={href} label={ctaLabel} className="border-white text-white hover:bg-white/10" /></div>
    </BannerFrame>
  );
}

export function MembershipBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame className={`grid gap-5 border border-[#d7c89b] bg-[#f8f5eb] p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-7 ${className}`}>
      <UsersRound aria-hidden="true" className="size-8 text-[#89723c]" /><div><p className="text-xs font-semibold text-[#796534]">会員プログラム</p><h2 className="mt-1 font-serif text-xl font-medium text-[#433a27]">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-[#655b43]">{description}</p>}</div><BannerAction href={href} label={ctaLabel} className="border-[#796534] text-[#514525]" />
    </BannerFrame>
  );
}

export function DemoRequestBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame className={`flex flex-col gap-5 border border-neutral-200 bg-white px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}>
      <div className="flex items-start gap-3"><div className="mt-1 grid size-10 shrink-0 place-items-center bg-[#e8f0f4] text-[#31576d]"><Headphones aria-hidden="true" className="size-5" /></div><div><p className="text-xs font-semibold text-[#31576d]">画面を見ながらご案内します</p><h2 className="mt-1 text-xl font-semibold text-neutral-950">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}</div></div><BannerAction href={href} label={ctaLabel} className="border-[#31576d] bg-[#31576d] text-white hover:bg-[#24475b]" />
    </BannerFrame>
  );
}

export function ConsultationBanner({ title, description, href, ctaLabel, className = "" }: CtaProps) {
  return (
    <BannerFrame className={`grid gap-5 bg-[#f5eee4] px-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}>
      <div><p className="text-xs font-semibold text-[#8a5e3d]">初回相談は無料</p><h2 className="mt-1 text-xl font-semibold text-[#3f3127]">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-[#665647]">{description}</p>}</div><div className="flex items-center gap-3"><MessageCircle aria-hidden="true" className="hidden size-5 text-[#8a5e3d] sm:block" /><BannerAction href={href} label={ctaLabel} className="border-[#76513a] text-[#573c2d]" /></div>
    </BannerFrame>
  );
}

