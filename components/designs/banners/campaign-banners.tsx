import { BannerAction, BannerFrame, type BannerBaseProps } from "./primitives";

type CampaignProps = BannerBaseProps & {
  amount?: string;
  previousAmount?: string;
  period?: string;
  couponCode?: string;
  href: string;
  ctaLabel: string;
};

export function SaleBanner({ title, description, amount = "20% OFF", period, href, ctaLabel, className = "" }: CampaignProps) {
  return (
    <BannerFrame className={`flex flex-col gap-4 bg-rose-700 px-5 py-5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}>
      <div className="flex items-center gap-5"><span className="text-3xl font-black leading-none sm:text-4xl">{amount}</span><div><h2 className="text-lg font-bold sm:text-xl">{title}</h2>{description && <p className="mt-1 text-sm text-white/85">{description}</p>}{period && <p className="mt-2 text-xs font-medium">{period}</p>}</div></div>
      <BannerAction href={href} label={ctaLabel} className="border-white text-white hover:bg-white/10" />
    </BannerFrame>
  );
}

export function DiscountBanner({ title, description, amount = "30%", previousAmount = "通常価格", href, ctaLabel, className = "" }: CampaignProps) {
  return (
    <BannerFrame className={`grid gap-4 border border-red-200 bg-red-50 p-5 text-red-950 sm:grid-cols-[1fr_auto_auto] sm:items-center ${className}`}>
      <div><p className="text-xs font-semibold text-red-700">期間限定価格</p><h2 className="mt-1 text-lg font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-red-900/80">{description}</p>}</div>
      <div className="flex items-baseline gap-2"><span className="text-4xl font-black tabular-nums">{amount}</span><span className="text-sm font-bold">OFF</span><del className="ml-2 text-xs text-red-900/70">{previousAmount}</del></div>
      <BannerAction href={href} label={ctaLabel} className="border-red-800 text-red-900" />
    </BannerFrame>
  );
}

export function CouponBanner({ title, description, couponCode = "SPRING15", period, href, ctaLabel, className = "" }: CampaignProps) {
  return (
    <BannerFrame className={`relative flex flex-col gap-5 overflow-hidden border border-amber-300 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}>
      <div className="absolute -left-4 top-1/2 size-8 -translate-y-1/2 rounded-full bg-white" aria-hidden="true" />
      <div><p className="text-xs font-semibold text-amber-800">クーポンコード</p><h2 className="mt-1 text-lg font-semibold text-amber-950">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-amber-900/80">{description}</p>}</div>
      <div className="flex items-center gap-4"><code className="border border-dashed border-amber-700 bg-white px-4 py-2 font-mono text-base font-bold tracking-wider text-amber-950">{couponCode}</code><div className="text-xs text-amber-900">{period}</div><BannerAction href={href} label={ctaLabel} className="border-amber-800 text-amber-950" /></div>
    </BannerFrame>
  );
}

export function LimitedTimeBanner({ title, description, period, href, ctaLabel, className = "" }: CampaignProps) {
  return (
    <BannerFrame className={`grid gap-4 border-l-[6px] border-orange-500 bg-orange-50 px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center ${className}`}>
      <div><p className="text-xs font-bold text-orange-800">受付期間　{period}</p><h2 className="mt-1 text-lg font-semibold text-neutral-950">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-neutral-700">{description}</p>}</div>
      <BannerAction href={href} label={ctaLabel} className="border-orange-800 text-orange-950" />
    </BannerFrame>
  );
}

export function NewProductBanner({ title, description, amount, href, ctaLabel, className = "" }: CampaignProps) {
  return (
    <BannerFrame className={`grid overflow-hidden bg-neutral-950 text-white sm:grid-cols-[1.4fr_1fr] ${className}`}>
      <div className="flex flex-col justify-center p-6 sm:p-9"><p className="text-xs font-bold tracking-wider text-lime-300">NEW ARRIVAL</p><h2 className="mt-2 text-2xl font-semibold">{title}</h2>{description && <p className="mt-2 max-w-lg text-sm leading-6 text-neutral-300">{description}</p>}<BannerAction href={href} label={ctaLabel} className="mt-5 w-fit border-white text-white hover:bg-white/10" /></div>
      <div className="flex min-h-36 items-center justify-center bg-lime-200 px-5 py-7 text-center text-neutral-950"><span className="max-w-sm text-3xl font-bold leading-tight">{amount ?? "新しい定番を、今日から。"}</span></div>
    </BannerFrame>
  );
}

export function FreeTrialBanner({ title, description, period, href, ctaLabel, className = "" }: CampaignProps) {
  return (
    <BannerFrame className={`flex flex-col gap-4 border border-blue-200 bg-blue-50 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}>
      <div><p className="text-xs font-semibold text-blue-800">まずは使い心地をお試しください</p><h2 className="mt-1 text-xl font-semibold text-blue-950">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-blue-900/80">{description}</p>}{period && <p className="mt-2 text-xs font-medium text-blue-900">{period}</p>}</div>
      <BannerAction href={href} label={ctaLabel} className="border-blue-800 bg-blue-800 text-white hover:bg-blue-900" />
    </BannerFrame>
  );
}

export function ReferralBanner({ title, description, amount = "紹介した方にも、された方にも。", href, ctaLabel, className = "" }: CampaignProps) {
  return (
    <BannerFrame className={`flex flex-col gap-4 bg-emerald-800 px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}>
      <div className="min-w-0"><p className="text-xs font-semibold text-emerald-200">友だち紹介キャンペーン</p><h2 className="mt-1 text-xl font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-white/85">{description}</p>}</div>
      <div className="text-sm font-medium text-emerald-100 sm:max-w-56">{amount}</div><BannerAction href={href} label={ctaLabel} className="border-white text-white hover:bg-white/10" />
    </BannerFrame>
  );
}

export function PointRewardBanner({ title, description, amount = "5倍", period, href, ctaLabel, className = "" }: CampaignProps) {
  return (
    <BannerFrame className={`grid gap-4 border-y-4 border-amber-500 bg-yellow-100 px-5 py-5 text-yellow-950 sm:grid-cols-[1fr_auto_auto] sm:items-center ${className}`}>
      <div><p className="text-xs font-semibold">会員さま限定</p><h2 className="mt-1 text-lg font-bold">{title}</h2>{description && <p className="mt-1 text-sm leading-6">{description}</p>}</div>
      <div className="text-right"><span className="text-3xl font-black">{amount}</span><span className="ml-1 text-sm font-bold">ポイント</span>{period && <p className="text-xs">{period}</p>}</div>
      <BannerAction href={href} label={ctaLabel} className="border-yellow-900 text-yellow-950" />
    </BannerFrame>
  );
}

export function FreeShippingBanner({ title, description, amount = "5,000円以上", href, ctaLabel, className = "" }: CampaignProps) {
  return (
    <BannerFrame className={`flex flex-col gap-4 border border-sky-200 bg-sky-50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between ${className}`}>
      <div className="flex items-center gap-4"><div aria-hidden="true" className="grid size-12 shrink-0 place-items-center border-2 border-sky-700 text-sky-800"><span className="text-xl">〒</span></div><div><p className="text-xs font-semibold text-sky-800">期間中のお届けが</p><h2 className="text-xl font-bold text-sky-950">{title}</h2>{description && <p className="mt-1 text-sm text-sky-900/80">{description}</p>}</div></div>
      <div className="flex items-center gap-4"><span className="text-sm font-semibold text-sky-900">{amount}から</span><BannerAction href={href} label={ctaLabel} className="border-sky-800 text-sky-950" /></div>
    </BannerFrame>
  );
}

export function EarlyBirdBanner({ title, description, amount = "早割価格", period, href, ctaLabel, className = "" }: CampaignProps) {
  return (
    <BannerFrame className={`relative grid gap-4 overflow-hidden bg-indigo-950 px-5 py-6 text-white sm:grid-cols-[1fr_auto_auto] sm:items-center ${className}`}>
      <div className="absolute inset-y-0 left-0 w-2 bg-cyan-400" aria-hidden="true" /><div className="pl-3"><p className="text-xs font-semibold text-cyan-200">早期お申し込み特典</p><h2 className="mt-1 text-lg font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-indigo-100">{description}</p>}</div>
      <p className="text-lg font-bold text-cyan-100">{amount}{period && <span className="mt-1 block text-xs font-normal">{period}まで</span>}</p><BannerAction href={href} label={ctaLabel} className="border-white text-white hover:bg-white/10" />
    </BannerFrame>
  );
}

export function SeasonalSaleBanner({ title, description, amount = "春の衣替え", period, href, ctaLabel, className = "" }: CampaignProps) {
  return (
    <BannerFrame className={`relative flex flex-col gap-4 overflow-hidden bg-[#f4eadb] px-6 py-7 text-[#493a2b] sm:flex-row sm:items-center sm:justify-between ${className}`}>
      <div className="absolute -right-8 -top-10 size-40 rounded-full border border-[#c77b50]/35" aria-hidden="true" /><div className="relative"><p className="text-xs font-medium text-[#8d5438]">季節のおすすめ</p><h2 className="mt-1 text-2xl font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6">{description}</p>}</div>
      <div className="relative flex items-center gap-4"><p className="text-right text-sm font-semibold">{amount}{period && <span className="mt-1 block text-xs font-normal">{period}</span>}</p><BannerAction href={href} label={ctaLabel} className="border-[#493a2b]" /></div>
    </BannerFrame>
  );
}
