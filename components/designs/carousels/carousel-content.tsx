"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, CalendarDays, UserRound, FolderOpen, CircleCheck } from "lucide-react";
import { type ReactNode } from "react";

/**
 * carousel-content.tsx
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 部品・型・サンプルデータはこのファイル内に同梱。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

function CarouselImageSlide({
  src,
  title,
  subtitle,
  href,
  variant = "photo",
}: {
  src: string;
  title: string;
  subtitle?: string;
  href?: string;
  variant?: "photo" | "hero" | "article" | "story";
}) {
  const overlay = variant === "hero" || variant === "story";
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white">
      <div
        className={`relative overflow-hidden bg-neutral-100 ${variant === "story" ? "aspect-[3/4]" : variant === "hero" ? "aspect-[21/10] min-h-64" : "aspect-[16/9]"}`}
      >
        <div
          data-parallax-layer
          className="absolute -inset-x-[15%] inset-y-0 motion-reduce:transition-none"
          style={{ transition: "transform var(--carousel-duration, 400ms) ease" }}
        >
          <Image
            src={src}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 960px"
            unoptimized
          />
        </div>
        {overlay && (
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-6 pt-20 text-white">
            <h3 className="text-xl font-medium sm:text-3xl">{title}</h3>
            {subtitle && <p className="mt-3 text-sm">{subtitle}</p>}
            {href && (
              <a
                href={href}
                className="mt-4 inline-block rounded border border-white/60 px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-white"
              >
                詳しく見る
              </a>
            )}
          </div>
        )}
      </div>
      {!overlay && (
        <div className="space-y-2 p-4">
          <h3 className="text-sm font-medium text-neutral-900">
            {href ? (
              <a
                href={href}
                className="rounded hover:underline focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          {subtitle && <p className="text-xs leading-6 text-neutral-500">{subtitle}</p>}
        </div>
      )}
    </article>
  );
}

function ProductIllustration({ detail = false }: { detail?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 240" className="h-full w-full">
      <rect width="320" height="240" fill="#f5f5f4" />
      <path d="M110 85V65a50 50 0 0 1 100 0v20" fill="none" stroke="#78716c" strokeWidth="9" />
      <path d="M76 77H244L262 213H58Z" fill="#d6d3d1" stroke="#a8a29e" strokeWidth="2" />
      <path d="M110 90V140M210 90V140" stroke="#78716c" strokeWidth="7" />
      {detail && <path d="M119 136H201V188H119Z" fill="#e7e5e4" stroke="#a8a29e" strokeWidth="2" />}
    </svg>
  );
}

function CarouselProductSlide({
  name,
  price,
  rank,
}: {
  name: string;
  price: number;
  rank?: number;
}) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white">
      {rank && (
        <span className="absolute top-3 left-3 z-10 flex size-8 items-center justify-center rounded-full bg-neutral-900 text-sm font-semibold text-white tabular-nums">
          {rank}
        </span>
      )}
      <div className="aspect-[4/3]">
        <ProductIllustration detail={rank ? rank % 2 === 0 : false} />
      </div>
      <div className="space-y-3 p-4">
        <h3 className="text-sm font-medium">{name}</h3>
        <p className="text-right text-sm tabular-nums">¥{price.toLocaleString("ja-JP")}</p>
        <Link
          href="/categories/card"
          className="inline-block rounded text-xs text-neutral-600 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          商品を見る
        </Link>
      </div>
    </article>
  );
}

function CarouselReviewSlide({
  name,
  role,
  text,
  rating,
}: {
  name: string;
  role: string;
  text: string;
  rating: number;
}) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6">
      <div>
        <div aria-label={`${rating}点 / 5点`} className="mb-4 flex gap-1">
          {[0, 1, 2, 3, 4].map((index) => (
            <Star
              key={index}
              aria-hidden="true"
              className={`size-4 ${index < rating ? "fill-amber-500 text-amber-500" : "text-neutral-300"}`}
            />
          ))}
        </div>
        <blockquote className="text-sm leading-7 text-neutral-700">{text}</blockquote>
      </div>
      <figcaption className="mt-6 border-t border-neutral-100 pt-4 text-sm font-medium">
        {name}
        <span className="mt-1 block text-xs font-normal text-neutral-500">{role}</span>
      </figcaption>
    </figure>
  );
}

function CarouselTeamSlide({
  name,
  initials,
  role,
}: {
  name: string;
  initials: string;
  role: string;
}) {
  return (
    <article className="h-full rounded-xl border border-neutral-200 bg-white p-6 text-center">
      <div
        aria-hidden="true"
        className="mx-auto mb-5 flex aspect-square w-2/3 max-w-36 items-center justify-center rounded-full bg-neutral-100 text-3xl font-light text-neutral-500"
      >
        {initials}
      </div>
      <h3 className="text-base font-medium">{name}</h3>
      <p className="mt-2 text-xs text-neutral-500">{role}</p>
    </article>
  );
}

function CarouselLogoSlide({ name }: { name: string }) {
  return (
    <div className="flex min-h-32 items-center justify-center rounded-xl border border-neutral-200 bg-white px-6 py-8 text-center text-xl font-semibold tracking-wide text-neutral-600">
      {name}
    </div>
  );
}

function CarouselCategorySlide({
  title,
  href,
  icon,
}: {
  title: string;
  href: string;
  icon: ReactNode;
}) {
  return (
    <a
      href={href}
      className="flex h-full flex-col items-center justify-center gap-4 rounded-xl border border-neutral-200 bg-white p-8 text-sm font-medium hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600"
    >
      <span aria-hidden="true" className="text-neutral-500 [&_svg]:size-8">
        {icon}
      </span>
      {title}
    </a>
  );
}

function CarouselEventSlide({
  month,
  day,
  title,
  venue,
}: {
  month: string;
  day: string;
  title: string;
  venue: string;
}) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="w-16 overflow-hidden rounded-lg border border-neutral-200 text-center">
          <div className="bg-neutral-900 py-1 text-xs text-white">{month}月</div>
          <div className="py-2 text-2xl font-medium tabular-nums">{day}</div>
        </div>
        <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-800">
          受付中
        </span>
      </div>
      <h3 className="text-sm leading-6 font-medium">{title}</h3>
      <p className="mt-3 flex items-center gap-2 text-xs text-neutral-500">
        <CalendarDays aria-hidden="true" className="size-4" />
        {venue}
      </p>
      <Link
        href="/categories/form"
        className="mt-6 block rounded-lg border border-neutral-300 px-3 py-2 text-center text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        詳細・申し込み
      </Link>
    </article>
  );
}

function CarouselOnboardingSlide({
  step,
  title,
  text,
}: {
  step: number;
  title: string;
  text: string;
}) {
  const Icon = [UserRound, FolderOpen, CircleCheck][(step - 1) % 3];
  return (
    <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white p-8 text-center">
      <div className="mb-6 rounded-2xl bg-neutral-100 p-6">
        <Icon aria-hidden="true" className="size-12 text-neutral-600" />
      </div>
      <h3 className="text-lg font-medium">{title}</h3>
      <p className="mt-3 max-w-xs text-sm leading-7 text-neutral-500">{text}</p>
    </div>
  );
}

function CarouselBannerSlide({
  label,
  title,
  period,
}: {
  label: string;
  title: string;
  period: string;
}) {
  return (
    <Link
      href="/categories/form"
      className="flex min-h-44 flex-col justify-between gap-6 rounded-xl border border-neutral-200 bg-neutral-900 p-6 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:flex-row sm:items-center sm:p-10"
    >
      <div>
        <span className="text-xs text-neutral-300">{label}</span>
        <h3 className="mt-2 text-xl font-medium sm:text-3xl">{title}</h3>
      </div>
      <span className="shrink-0 rounded-full border border-white/30 px-4 py-2 text-xs">
        {period}
      </span>
    </Link>
  );
}

function CarouselVideoSlide({ title, poster }: { title: string; poster: string }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
      <video
        controls
        playsInline
        preload="none"
        poster={poster}
        width={1280}
        height={720}
        className="aspect-video w-full bg-neutral-950"
      >
        <source
          src="https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/video/ambient-video.mp4"
          type="video/mp4"
        />
        <track
          kind="captions"
          srcLang="ja"
          label="日本語"
          src="https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/video/ambient-video-ja.vtt"
          default
        />
        動画を再生できるブラウザでご覧ください。
      </video>
      <figcaption className="p-4 text-sm font-medium">{title}</figcaption>
    </figure>
  );
}

export { CarouselImageSlide };
export { ProductIllustration };
export { CarouselProductSlide };
export { CarouselReviewSlide };
export { CarouselTeamSlide };
export { CarouselLogoSlide };
export { CarouselCategorySlide };
export { CarouselEventSlide };
export { CarouselOnboardingSlide };
export { CarouselBannerSlide };
export { CarouselVideoSlide };
