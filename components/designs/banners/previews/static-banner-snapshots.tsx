import { BannerFrame } from "../primitives";

export function NewsletterBannerSnapshot() {
  return <BannerFrame className="grid gap-5 bg-[#e8f0f2] px-5 py-6 text-[#233e49] sm:grid-cols-[1fr_auto] sm:items-center"><div><p className="text-xs font-semibold text-[#496b78]">月1回のメールマガジン</p><h2 className="mt-1 text-xl font-semibold">暮らしに役立つ情報をお届けします</h2><p className="mt-1 text-sm leading-6 text-[#536b73]">新着記事やイベント案内をメールでご案内します。</p></div><div className="flex w-full max-w-md flex-col gap-2 sm:flex-row"><span aria-hidden="true" className="h-11 min-w-0 flex-1 border border-[#a5bdc5] bg-white px-3 py-3 text-sm text-neutral-400">メールアドレス</span><span className="inline-flex h-11 items-center justify-center bg-[#365f6c] px-4 text-sm font-semibold text-white">登録する</span></div></BannerFrame>;
}

export function ProgressBannerSnapshot() {
  return <BannerFrame className="grid gap-4 border border-[#ccdbd3] bg-[#f1f6f2] px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center"><div><p className="text-xs font-semibold text-[#496b57]">今月の目標</p><h2 className="mt-1 text-lg font-semibold text-[#243d2e]">地域の植樹活動に参加しませんか</h2><p className="mt-1 text-sm leading-6 text-[#53695b]">目標まであと少しです。</p><div className="mt-3 flex items-center gap-3"><progress aria-label="目標達成率" value={68} max={100} className="h-2 w-full accent-[#4d795a]"/><span className="text-sm font-semibold tabular-nums">68%</span></div></div><div className="grid size-16 place-items-center rounded-full border-[5px] border-[#9bb59f] text-sm font-semibold text-[#34533d]">68%</div></BannerFrame>;
}
