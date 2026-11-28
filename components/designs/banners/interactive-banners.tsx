"use client";

import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, Pause, Play, X } from "lucide-react";
import { useCarouselPlayback } from "../carousels/use-carousel-playback";
import { Motion } from "../animations/motion";
import { BannerAction, BannerFrame, type BannerBaseProps } from "./primitives";
import styles from "./banner-effects.module.css";

type DynamicProps = BannerBaseProps & { href?: string; ctaLabel?: string; className?: string };

export function DismissibleBanner({ title, description, className = "" }: DynamicProps) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return <BannerFrame className={`flex items-start justify-between gap-4 border-l-4 border-[#3c6e5a] bg-[#edf4ef] px-5 py-4 ${className}`}><div><p className="text-xs font-semibold text-[#3c6e5a]">お知らせ</p><h2 className="mt-1 text-base font-semibold text-neutral-950">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-neutral-700">{description}</p>}</div><button type="button" aria-label="お知らせを閉じる" onClick={() => setOpen(false)} className="grid size-10 shrink-0 place-items-center text-neutral-600 hover:bg-white focus-visible:outline-2"><X aria-hidden="true" className="size-5" /></button></BannerFrame>;
}

export function ExpandableBanner({ title, description, className = "" }: DynamicProps) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = "banner-expandable-details";
  return <BannerFrame className={`border border-neutral-200 bg-white p-5 ${className}`}><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-base font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}</div><button type="button" aria-expanded={expanded} aria-controls={detailsId} onClick={() => setExpanded((value) => !value)} className="min-h-10 shrink-0 text-left text-sm font-semibold text-[#315b73] underline underline-offset-4 focus-visible:outline-2">{expanded ? "閉じる" : "詳細を表示"}</button></div>{expanded && <div id={detailsId} className="mt-4 border-t border-neutral-200 pt-4 text-sm leading-6 text-neutral-700">料金やご利用条件など、判断に必要な内容をここに表示します。内容を確認してから次の手続きへ進めます。</div>}</BannerFrame>;
}

export function MarqueeBanner({ title, description, className = "" }: DynamicProps) {
  const [paused, setPaused] = useState(false);
  const message = description ? `${title}　｜　${description}` : title;
  return <BannerFrame className={`${styles.marquee} ${paused ? styles.marqueePaused : ""} border-y border-[#c8d6df] bg-[#eaf1f5] py-3 text-[#223f52] ${className}`} aria-label={message}><div className="flex items-center gap-3 px-3 sm:px-5"><div className={`${styles.marquee} min-w-0 flex-1`}><div className={styles.marqueeTrack} aria-hidden="true"><span className="px-6 text-base font-semibold">{message}　　・　　</span><span className="px-6 text-base font-semibold">{message}　　・　　</span></div></div><button type="button" aria-label={paused ? "文字の移動を再開" : "文字の移動を停止"} aria-pressed={paused} onClick={() => setPaused((value) => !value)} className="grid size-10 shrink-0 place-items-center border border-[#9fb4c0] bg-white text-[#284b5e] focus-visible:outline-2">{paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}</button></div><span className="sr-only">{message}</span></BannerFrame>;
}

export function RotatingBanner({ className = "" }: { className?: string }) {
  const messages = [
    { label: "お知らせ", title: "棚卸しに伴う出荷休止のお知らせ", date: "6月28日" },
    { label: "キャンペーン", title: "対象商品は期間中ポイント5倍", date: "7月1日〜7月15日" },
    { label: "イベント", title: "使い方相談会をオンラインで開催します", date: "7月10日 14:00" },
  ];
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const playback = useCarouselPlayback(root, {
    enabled: true,
    interval: 5000,
    resetKey: active,
    advance: () => setActive((index) => (index + 1) % messages.length),
  });
  const current = messages[active];
  return <div ref={root} {...playback.interactionProps} className={`border-y border-neutral-200 bg-white ${className}`}><div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:gap-5 sm:px-6"><span className="w-fit border border-[#51677a] px-2 py-1 text-xs font-semibold text-[#3d566b]">{current.label}</span><div className="min-w-0 flex-1"><h2 className="text-sm font-semibold leading-6 text-neutral-950">{current.title}</h2><time className="mt-1 block text-xs text-neutral-500">{current.date}</time></div><div className="flex items-center gap-2"><button type="button" aria-label="前のお知らせ" onClick={() => { setActive((index) => (index + messages.length - 1) % messages.length); playback.setPaused(true); }} className="grid size-10 place-items-center border border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2"><ArrowLeft aria-hidden="true" className="size-4" /></button><span className="min-w-10 text-center text-xs tabular-nums text-neutral-600">{active + 1} / {messages.length}</span><button type="button" aria-label="次のお知らせ" onClick={() => { setActive((index) => (index + 1) % messages.length); playback.setPaused(true); }} className="grid size-10 place-items-center border border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2"><ArrowRight aria-hidden="true" className="size-4" /></button><button type="button" aria-label={playback.paused ? "自動切り替えを再開" : "自動切り替えを停止"} aria-pressed={playback.paused} onClick={playback.toggle} className="grid size-10 place-items-center border border-neutral-300 hover:bg-neutral-50 focus-visible:outline-2">{playback.paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}</button></div></div></div>;
}

export function AnimatedGradientBanner({ title, description, href, ctaLabel, className = "" }: DynamicProps) {
  return <BannerFrame className={`${styles.animatedGradient} flex flex-col gap-4 bg-[linear-gradient(110deg,#155e75,#0f766e,#355d42)] px-5 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}><div><h2 className="text-xl font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-white/85">{description}</p>}</div>{href && ctaLabel && <BannerAction href={href} label={ctaLabel} className="border-white text-white hover:bg-white/10" />}</BannerFrame>;
}

export function ShineBanner({ title, description, href, ctaLabel, className = "" }: DynamicProps) {
  return <BannerFrame className={`${styles.shine} bg-[#234e3d] px-5 py-6 text-white sm:px-8 ${className}`}><div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-xl font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-white/85">{description}</p>}</div>{href && ctaLabel && <BannerAction href={href} label={ctaLabel} className="border-white text-white hover:bg-white/10" />}</div></BannerFrame>;
}

export function SlideInBanner({ title, description, href, ctaLabel, className = "" }: DynamicProps) {
  return <Motion effect="left" duration={700} once className={className}><BannerFrame className="grid gap-4 border-l-4 border-[#b86a3d] bg-[#f5eee6] px-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center"><div><p className="text-xs font-semibold text-[#8b4f31]">今月の特集</p><h2 className="mt-1 text-xl font-semibold text-[#3c3028]">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-[#625449]">{description}</p>}</div>{href && ctaLabel && <BannerAction href={href} label={ctaLabel} className="border-[#80503a]" />}</BannerFrame></Motion>;
}

export function ParallaxBanner({ title, description, href, ctaLabel, imageSrc = "/heroes/architecture.jpg", className = "" }: DynamicProps & { imageSrc?: string }) {
  return <BannerFrame className={`${styles.parallax} relative isolate flex min-h-64 items-center overflow-hidden bg-neutral-900 bg-cover bg-center px-5 py-8 text-white sm:px-10 ${className}`} style={{ backgroundImage: `linear-gradient(90deg, rgb(0 0 0 / .72), rgb(0 0 0 / .16)), url("${imageSrc}")` }}><div className="max-w-2xl"><p className="text-xs font-semibold text-white/85">街と暮らす、これから。</p><h2 className="mt-2 text-2xl font-semibold">{title}</h2>{description && <p className="mt-2 text-sm leading-6 text-white/90">{description}</p>}{href && ctaLabel && <BannerAction href={href} label={ctaLabel} className="mt-5 border-white text-white hover:bg-white/10" />}</div></BannerFrame>;
}

export function VideoBanner({ title, description, href, ctaLabel, src = "/video/ambient-video.mp4", poster = "/heroes/architecture.jpg", className = "" }: DynamicProps & { src?: string; poster?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!video || !root) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (!visible || document.visibilityState !== "visible" || (reducedMotion.matches && !manualPlay) || userPaused) {
        video.pause();
      } else {
        void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.1 });
    observer.observe(root);
    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
      video.pause();
    };
  }, [manualPlay, userPaused]);
  return <section ref={rootRef} className={`relative isolate flex min-h-64 items-end overflow-hidden bg-neutral-900 text-white ${className}`}><video ref={videoRef} aria-hidden="true" onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} className="absolute inset-0 -z-20 size-full object-cover" muted loop playsInline preload="none" poster={poster}><source src={src} type="video/mp4" /><track kind="captions" srcLang="ja" label="日本語" src="/video/ambient-video-ja.vtt" /></video><div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 to-black/15" /><div className="max-w-2xl p-6 sm:p-9"><h2 className="text-2xl font-semibold">{title}</h2>{description && <p className="mt-2 text-sm leading-6 text-white/90">{description}</p>}<div className="mt-4 flex flex-wrap items-center gap-3"><button type="button" aria-label={playing ? "背景動画を停止" : "背景動画を再生"} aria-pressed={playing} onClick={() => { if (playing) { setUserPaused(true); setManualPlay(false); } else { setUserPaused(false); setManualPlay(true); } }} className="inline-flex min-h-10 items-center gap-2 border border-white px-3 py-2 text-sm text-white hover:bg-white/10 focus-visible:outline-2">{playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}{playing ? "動画を停止" : "動画を再生"}</button>{href && ctaLabel && <BannerAction href={href} label={ctaLabel} className="border-white text-white hover:bg-white/10" />}</div></div></section>;
}

export function InteractiveBanner({ title, description, href, ctaLabel, className = "" }: DynamicProps) {
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
  };
  return <BannerFrame onPointerMove={onPointerMove} className={`${styles.interactive} border border-[#aac2d2] bg-[#eaf2f6] px-5 py-6 text-[#1f4053] sm:px-8 ${className}`}><div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-semibold text-[#426d84]">サービスのご案内</p><h2 className="mt-1 text-xl font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-[#496274]">{description}</p>}</div>{href && ctaLabel && <BannerAction href={href} label={ctaLabel} className="border-[#315b72]" />}</div></BannerFrame>;
}

export function ProgressBanner({ title, description, progress = 68, className = "" }: DynamicProps & { progress?: number }) {
  const safeProgress = Math.min(100, Math.max(0, Number.isFinite(progress) ? progress : 0));
  return <BannerFrame className={`grid gap-4 border border-[#ccdbd3] bg-[#f1f6f2] px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center ${className}`}><div><p className="text-xs font-semibold text-[#496b57]">今月の目標</p><h2 className="mt-1 text-lg font-semibold text-[#243d2e]">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-[#53695b]">{description}</p>}<div className="mt-3 flex items-center gap-3"><progress aria-label="目標達成率" value={safeProgress} max={100} className="h-2 w-full accent-[#4d795a]"/><span className="shrink-0 text-sm font-semibold tabular-nums">{safeProgress}%</span></div></div><div className="grid size-16 place-items-center rounded-full border-[5px] border-[#9bb59f] text-sm font-semibold text-[#34533d]">{safeProgress}%</div></BannerFrame>;
}

export function CopyCouponBanner({ title, description, couponCode = "KURASHI10", className = "" }: DynamicProps & { couponCode?: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const copy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(couponCode);
      setCopied(true);
      setFailed(false);
    } catch {
      setCopied(false);
      setFailed(true);
    }
  };
  return <BannerFrame className={`flex flex-col gap-4 border-2 border-dashed border-[#a8503a] bg-[#fff6ed] px-5 py-5 text-[#3e3029] sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}><div><p className="text-xs font-semibold text-[#8c4634]">クーポンをご利用ください</p><h2 className="mt-1 text-lg font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-[#68574d]">{description}</p>}</div><div className="flex items-center gap-3"><code className="border border-dashed border-[#9a664e] bg-white px-4 py-2 font-mono text-base font-bold tracking-wider">{couponCode}</code><button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 border border-[#78452f] px-4 py-2 text-sm font-medium hover:bg-[#f9eadf] focus-visible:outline-2"><span className="sr-only">クーポンコード </span>{copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}{copied ? "コピー済み" : "コピー"}</button></div><span role="status" aria-live="polite" className="sr-only">{failed ? "コピーできませんでした" : copied ? "クーポンコードをコピーしました" : ""}</span></BannerFrame>;
}

export function NewsletterBanner({ title, description, className = "" }: DynamicProps) {
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (event.currentTarget.reportValidity()) setSubmitted(true);
  };
  return <BannerFrame className={`grid gap-5 bg-[#e8f0f2] px-5 py-6 text-[#233e49] sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 ${className}`}><div><p className="text-xs font-semibold text-[#496b78]">月1回のメールマガジン</p><h2 className="mt-1 text-xl font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-[#536b73]">{description}</p>}</div><form onSubmit={submit} className="flex w-full max-w-md flex-col gap-2 sm:flex-row"><label className="sr-only" htmlFor="banner-newsletter-email">メールアドレス</label><input id="banner-newsletter-email" type="email" required placeholder="メールアドレス" className="h-11 min-w-0 flex-1 border border-[#a5bdc5] bg-white px-3 text-sm focus-visible:outline-2"/><button type="submit" className="inline-flex h-11 items-center justify-center gap-2 bg-[#365f6c] px-4 text-sm font-semibold text-white hover:bg-[#294d58] focus-visible:outline-2">{submitted ? <Check aria-hidden="true" className="size-4" /> : null}{submitted ? "登録しました" : "登録する"}</button><span role="status" aria-live="polite" className="sr-only">{submitted ? "登録を受け付けました。サンプルのためメールは送信されていません。" : ""}</span></form></BannerFrame>;
}

export function CountdownBanner({ title, description, endDate, href, ctaLabel, className = "" }: DynamicProps & { endDate: string }) {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    const target = Date.parse(endDate);
    let timer: number | undefined;
    const clear = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
    };
    const update = () => {
      clear();
      const ms = Number.isFinite(target) ? Math.max(0, target - Date.now()) : 0;
      setRemaining(ms);
      if (ms > 0 && document.visibilityState === "visible") timer = window.setTimeout(update, 1000);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") update();
      else clear();
    };
    update();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      clear();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [endDate]);
  const seconds = remaining === null ? null : Math.floor(remaining / 1000);
  const parts = seconds === null ? null : {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
  return <BannerFrame className={`grid gap-4 bg-[#283d4b] px-5 py-6 text-white sm:grid-cols-[1fr_auto_auto] sm:items-center sm:px-8 ${className}`}><div><p className="text-xs font-semibold text-[#d6bb7c]">受付終了まで</p><h2 className="mt-1 text-xl font-semibold">{title}</h2>{description && <p className="mt-1 text-sm leading-6 text-white/80">{description}</p>}</div><div aria-live="off" className="flex items-baseline gap-2 font-mono tabular-nums">{parts ? seconds === 0 ? <span className="text-sm font-semibold">受付終了</span> : <><TimePart value={parts.days} label="日"/><TimePart value={parts.hours} label="時間"/><TimePart value={parts.minutes} label="分"/><TimePart value={parts.seconds} label="秒"/></> : <span className="text-sm">残り時間を確認中</span>}</div>{href && ctaLabel && <BannerAction href={href} label={ctaLabel} className="border-white text-white hover:bg-white/10" />}</BannerFrame>;
}

function TimePart({ value, label }: { value: number; label: string }) {
  return <span className="text-xl font-bold">{String(value).padStart(2, "0")}<span className="ml-1 text-xs font-normal">{label}</span></span>;
}
