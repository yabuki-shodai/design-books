"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause } from "lucide-react";

/**
 * 動画背景
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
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

type DynamicProps = BannerBaseProps & {
  href?: string;
  ctaLabel?: string;
  className?: string;
};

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

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function VideoBanner({
  title,
  description,
  href,
  ctaLabel,
  src = "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/video/ambient-video.mp4",
  poster = "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/architecture.jpg",
  className = "",
}: DynamicProps & {
  src?: string;
  poster?: string;
}) {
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
      if (
        !visible ||
        document.visibilityState !== "visible" ||
        (reducedMotion.matches && !manualPlay) ||
        userPaused
      ) {
        video.pause();
      } else {
        void video
          .play()
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.1 },
    );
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
  return (
    <section
      ref={rootRef}
      className={`relative isolate flex min-h-64 items-end overflow-hidden bg-neutral-900 text-white ${className}`}
    >
      <video
        ref={videoRef}
        aria-hidden="true"
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        className="absolute inset-0 -z-20 size-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
      >
        <source src={src} type="video/mp4" />
        <track
          kind="captions"
          srcLang="ja"
          label="日本語"
          src="https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/video/ambient-video-ja.vtt"
        />
      </video>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 to-black/15" />
      <div className="max-w-2xl p-6 sm:p-9">
        <h2 className="text-2xl font-semibold">{title}</h2>
        {description && <p className="mt-2 text-sm leading-6 text-white/90">{description}</p>}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-label={playing ? "背景動画を停止" : "背景動画を再生"}
            aria-pressed={playing}
            onClick={() => {
              if (playing) {
                setUserPaused(true);
                setManualPlay(false);
              } else {
                setUserPaused(false);
                setManualPlay(true);
              }
            }}
            className="inline-flex min-h-10 items-center gap-2 border border-white px-3 py-2 text-sm text-white hover:bg-white/10 focus-visible:outline-2"
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-4" />
            ) : (
              <Play aria-hidden="true" className="size-4" />
            )}
            {playing ? "動画を停止" : "動画を再生"}
          </button>
          {href && ctaLabel && (
            <BannerAction
              href={href}
              label={ctaLabel}
              className="border-white text-white hover:bg-white/10"
            />
          )}
        </div>
      </div>
    </section>
  );
}

const href = "/categories/banner";

function VideoBannerExample() {
  return (
    <VideoBanner
      {...{
        title: "空間の変化を映像でご紹介",
        description: "素材と光の組み合わせをご覧いただけます。",
        src: "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/video/ambient-video.mp4",
        poster:
          "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/banners/video-poster.webp",
        href,
        ctaLabel: "施工例を見る",
      }}
    />
  );
}

export { VideoBanner };
export { VideoBannerExample as Example };
