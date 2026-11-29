"use client";

import { type ReactNode, useRef, useEffect } from "react";
import { Layers, ArrowUpRight } from "lucide-react";
import "./header-scroll-animation.css";

/**
 * スクロール時のヘッダー
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: header-scroll-animation.css を同じ階層に配置。
 */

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

function HeaderScrollAnimation({
  header,
  children,
  disabled = false,
}: {
  header: ReactNode;
  children: ReactNode;
  disabled?: boolean;
}) {
  const ref = useScrollScene({ disabled });
  return (
    <div ref={ref} className="animation-header-scroll relative min-h-[180svh]">
      <div className="animation-changing-header sticky top-0 z-10 border-b border-slate-200 px-6 py-5">
        {header}
      </div>
      <div className="px-6 py-20">{children}</div>
    </div>
  );
}

function SampleHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-5">
      <span className="text-sm font-semibold tracking-widest">SAMPLE STUDIO</span>
      <span className="text-xs text-slate-500">架空の企業</span>
    </div>
  );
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

function ServiceContent({
  title = "チームの情報を、ひとつに。",
  description = "必要な情報を整理し、次のアクションまで迷わず進めます。",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <>
      <Layers aria-hidden="true" className="mb-6 size-8 text-teal-800" />
      <h3 className="text-xl font-semibold leading-snug">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
      <span className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-teal-800">
        サービスを見る
        <ArrowUpRight aria-hidden="true" size={17} />
      </span>
    </>
  );
}

function HeaderScrollAnimationPreview() {
  return (
    <HeaderScrollAnimation header={<SampleHeader />}>
      <CompanyCopy />
      <div className="mt-[65svh]">
        <ServiceContent title="次の仕事へ、自然につながる。" />
      </div>
    </HeaderScrollAnimation>
  );
}

export { HeaderScrollAnimation };
export { HeaderScrollAnimationPreview as Example };
