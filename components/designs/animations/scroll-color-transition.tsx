"use client";

import { type ReactNode, useRef, useEffect, type CSSProperties } from "react";
import Image from "next/image";
import { ChartNoAxesCombined, Check } from "lucide-react";
import "./scroll-color-transition.css";

/**
 * 背景色の連続変化
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: scroll-color-transition.css を同じ階層に配置。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

type ScrollSceneProps = {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  scrollLength?: number;
  src?: string;
  poster?: string;
  label?: string;
};

type ScrollSceneMode =
  | "sticky"
  | "horizontal"
  | "parallax"
  | "progress"
  | "scale"
  | "stack"
  | "story"
  | "image-switch"
  | "color"
  | "timeline"
  | "video"
  | "zoom"
  | "image-parallax";

function useScrollScene({
  disabled = false,
  native = false,
  src,
}: {
  disabled?: boolean;
  native?: boolean;
  src?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || disabled || root.closest("[inert]")) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const nativeTimeline = native && CSS.supports("animation-timeline", "view()");
    const panels = [...root.querySelectorAll<HTMLElement>("[data-scroll-panel]")];
    const video = root.querySelector("video");
    let frame = 0,
      visible = false,
      lastSeek = 0,
      listening = false;
    const reset = () => {
      root.removeAttribute("data-enhanced");
      root.style.removeProperty("--p");
      panels.forEach((p) => {
        p.hidden = false;
      });
    };
    const measure = () => {
      frame = 0;
      if (!visible || document.visibilityState !== "visible" || media.matches) return;
      const rect = root.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)));
      root.style.setProperty("--p", String(progress));
      const active = Math.min(panels.length - 1, Math.floor(progress * panels.length));
      panels.forEach((panel, i) => {
        panel.hidden = i !== active;
      });
      if (video && src) {
        if (!video.getAttribute("src")) {
          video.src = src;
          video.load();
        }
        const now = performance.now();
        if (Number.isFinite(video.duration) && !video.seeking && now - lastSeek > 120) {
          const time = progress * video.duration;
          if (Math.abs(video.currentTime - time) > 0.12) {
            video.currentTime = time;
            lastSeek = now;
          }
        }
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const update = () => {
      const active = visible && document.visibilityState === "visible" && !media.matches;
      if (active) {
        root.dataset.enhanced = "true";
        root.dataset.native = String(nativeTimeline);
        if (!nativeTimeline) {
          if (!listening) {
            addEventListener("scroll", schedule, { passive: true });
            addEventListener("resize", schedule);
            listening = true;
          }
          schedule();
        }
      } else {
        if (listening) {
          removeEventListener("scroll", schedule);
          removeEventListener("resize", schedule);
          listening = false;
        }
        cancelAnimationFrame(frame);
        frame = 0;
        if (media.matches) reset();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(root);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    video?.addEventListener("loadedmetadata", schedule);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      video?.removeEventListener("loadedmetadata", schedule);
      if (video) {
        video.removeAttribute("src");
        video.load();
      }
      reset();
    };
  }, [disabled, native, src]);
  return ref;
}

function ScrollScene({
  mode,
  children,
  className = "",
  disabled = false,
  scrollLength = 240,
  src,
  poster,
  label = "スクロールで変化する映像",
}: ScrollSceneProps & {
  mode: ScrollSceneMode;
}) {
  const native = ["horizontal", "parallax", "scale", "zoom", "image-parallax"].includes(mode);
  const ref = useScrollScene({ disabled, native, src });
  return (
    <div
      ref={ref}
      data-mode={mode}
      className={`animation-scroll-scene ${className}`}
      style={{ "--scroll-length": `${Math.max(140, scrollLength)}svh` } as CSSProperties}
    >
      <div className="animation-scroll-stage">
        {mode === "progress" && (
          <div className="animation-progress-track" aria-hidden="true">
            <div className="animation-progress-fill" />
          </div>
        )}
        {mode === "video" ? (
          <div className="space-y-5">
            <video
              controls
              muted
              playsInline
              preload="none"
              poster={poster}
              aria-label={label}
              className="aspect-video w-full rounded-lg bg-slate-900"
            >
              <track
                kind="captions"
                src="https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/video/ambient-video-ja.vtt"
                srcLang="ja"
                label="日本語"
                default
              />
            </video>
            <p className="text-sm leading-7 text-slate-600">
              スクロール位置に合わせて映像が進みます。{children}
            </p>
            <a href={src} className="text-sm text-teal-800 underline">
              映像ファイルを開く
            </a>
          </div>
        ) : (
          <div className="animation-scroll-content">{children}</div>
        )}
      </div>
    </div>
  );
}

function ScrollColorTransition(props: ScrollSceneProps) {
  return <ScrollScene {...props} mode="color" />;
}

function CompanyCopy({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-5">
      <p className="text-xs font-semibold tracking-[.18em] text-teal-800">
        SAMPLE STUDIO · 架空の企業
      </p>
      <h2
        className={`${compact ? "text-2xl" : "text-3xl sm:text-5xl"} font-semibold leading-[1.4] tracking-tight [text-wrap:balance]`}
      >
        働く時間に、
        <br />
        新しい余白を。
      </h2>
      <p className="max-w-lg text-sm leading-7 text-slate-600">
        日々の業務をひとつにつなぎ、チームの可能性を広げる。私たちは、心地よく働ける仕組みをつくります。
      </p>
    </div>
  );
}

function RevealIntro() {
  return (
    <section className="flex min-h-[80svh] items-center px-6 py-14 sm:px-10">
      <CompanyCopy />
    </section>
  );
}

const sampleImages = [
  "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/images/backgrounds/images.jpeg",
  "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/animations/studio.svg",
  "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/animations/teamspace.svg",
];

function Photo({
  src = sampleImages[0],
  alt = "自然と働く場を表現したブランドビジュアル",
  className = "",
}: {
  src?: string;
  alt?: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      sizes="(max-width: 768px) 100vw, 70vw"
      className={`h-full w-full object-cover ${className}`}
      unoptimized
    />
  );
}

function ProductScreen({ tab = 0, compact = false }: { tab?: number; compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs">
        <span className="font-semibold tracking-widest">SAMPLE WORKS</span>
        <span className="text-slate-500">デモ画面</span>
      </div>
      <div className="flex">
        <div className="hidden w-32 shrink-0 space-y-5 border-r border-slate-100 p-4 text-xs text-slate-500 sm:block">
          <p className="font-semibold text-teal-800">概要</p>
          <p>プロジェクト</p>
          <p>レポート</p>
          <p>設定</p>
        </div>
        <div className="min-w-0 flex-1 p-4 sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-semibold">
              {["チームの状況", "プロジェクト管理", "分析レポート"][tab % 3]}
            </h3>
            <ChartNoAxesCombined aria-hidden="true" size={20} className="text-teal-700" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["進行中", "完了", "達成率"].map((label, i) => (
              <div key={label} className="rounded-lg bg-slate-50 p-3">
                <p className="text-[10px] text-slate-500">{label}</p>
                <p className="mt-2 font-semibold tabular-nums">
                  {[12 + tab * 3, 38 + tab * 6, 86 + tab * 4][i]}
                  {i === 2 ? "%" : ""}
                </p>
              </div>
            ))}
          </div>
          {!compact && (
            <div className="mt-5 space-y-3">
              {["企画内容の確認", "デザインの共有", "次回の打ち合わせ"].map((t, i) => (
                <div
                  key={t}
                  className="flex items-center gap-3 rounded border border-slate-100 p-3 text-xs"
                >
                  <Check aria-hidden="true" size={15} className="text-teal-700" />
                  {t}
                  <span className="ml-auto text-slate-400">0{i + 1}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StoryPanel({ index = 0, photo = false }: { index?: number; photo?: boolean }) {
  const titles = ["現状を、ひもとく。", "仕組みを、つなぐ。", "チームで、育てる。"];
  return (
    <section
      className="animation-scroll-panel grid items-center gap-8 py-8 md:grid-cols-2"
      data-scroll-panel
    >
      <div>
        <p className="mb-5 text-xs font-semibold tracking-widest text-teal-800">
          0{index + 1} / OUR APPROACH
        </p>
        <h2 className="text-3xl font-semibold leading-normal">{titles[index]}</h2>
        <p className="mt-5 text-sm leading-7 text-slate-600">
          {
            [
              "一人ひとりの働き方を知り、業務の流れをていねいに整理します。",
              "必要な情報をひとつにまとめ、チームが自然につながる環境をつくります。",
              "日々の気づきを共有し、少しずつ改善を重ねていきます。",
            ][index]
          }
        </p>
      </div>
      <div className="min-w-0">
        {photo ? (
          <div className="aspect-[4/3] overflow-hidden rounded-xl">
            <Photo src={sampleImages[index]} />
          </div>
        ) : (
          <ProductScreen tab={index} />
        )}
      </div>
    </section>
  );
}

function RevealTail() {
  return <div className="h-[35svh]" aria-hidden="true" />;
}

function ScrollColorTransitionPreview() {
  return (
    <>
      <RevealIntro />
      <ScrollColorTransition>
        {[0, 1, 2].map((index) => (
          <StoryPanel key={index} index={index} photo={false} />
        ))}
      </ScrollColorTransition>
      <RevealTail />
    </>
  );
}

export { ScrollColorTransition };
export { ScrollColorTransitionPreview as Example };
