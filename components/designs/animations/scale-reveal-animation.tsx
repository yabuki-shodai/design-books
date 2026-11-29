"use client";

import { type ReactNode, type CSSProperties, useRef, useEffect } from "react";
import { Layers, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import "./scale-reveal-animation.css";

/**
 * スケール出現
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: scale-reveal-animation.css を同じ階層に配置。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

type MotionProps = {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  easing?: string;
  distance?: number;
  scale?: number;
  threshold?: number;
  once?: boolean;
  repeat?: boolean;
  disabled?: boolean;
  staggerDelay?: number;
  style?: CSSProperties;
};

type MotionEffect =
  | "layer"
  | "backgroundZoom"
  | "fade"
  | "up"
  | "left"
  | "right"
  | "zoom"
  | "mask"
  | "blur"
  | "scale"
  | "line"
  | "pan"
  | "float"
  | "draw"
  | "curtain"
  | "circle"
  | "gray"
  | "overlay"
  | "sweep"
  | "rotate"
  | "pulse"
  | "marquee"
  | "morph"
  | "crossfade";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.
function Motion({
  children,
  className = "",
  effect = "up",
  duration = 850,
  delay = 0,
  easing = "cubic-bezier(.22,1,.36,1)",
  distance = 28,
  scale = 0.92,
  threshold = 0.12,
  once = true,
  repeat = false,
  disabled = false,
  staggerDelay = 110,
  style,
  group = false,
}: MotionProps & {
  effect?: MotionEffect;
  group?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || disabled || root.closest("[inert]")) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let started = false,
      inView = false;
    const clear = () => {
      root.removeAttribute("data-motion-ready");
      started = false;
    };
    const update = () => {
      if (media.matches) {
        clear();
        return;
      }
      if (inView && document.visibilityState === "visible") {
        if (!started) {
          if (group)
            root
              .querySelectorAll<HTMLElement | SVGElement>("[data-motion-item]")
              .forEach((node, index) => {
                node.style.setProperty("--motion-index", String(index));
                if (node.dataset.motionEffect)
                  node.style.setProperty(
                    "--motion-name",
                    `design-animation-${node.dataset.motionEffect}`,
                  );
              });
          root.dataset.motionReady = "true";
          started = true;
        }
        root.style.setProperty("--motion-state", "running");
      } else {
        root.style.setProperty("--motion-state", "paused");
        if (!inView && !once && !repeat) clear();
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: Math.min(1, Math.max(0, threshold)) },
    );
    observer.observe(root);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      clear();
    };
  }, [
    effect,
    duration,
    delay,
    easing,
    distance,
    scale,
    threshold,
    once,
    repeat,
    disabled,
    staggerDelay,
    group,
  ]);
  return (
    <div
      ref={ref}
      data-motion-group={group}
      className={`animation-motion ${className}`}
      style={
        {
          "--motion-name": `design-animation-${effect}`,
          "--motion-duration": `${Math.max(100, duration)}ms`,
          "--motion-delay": `${Math.max(0, delay)}ms`,
          "--motion-easing": easing,
          "--motion-distance": `${distance}px`,
          "--motion-scale": scale,
          "--motion-stagger": `${staggerDelay}ms`,
          "--motion-iterations": repeat ? "infinite" : 1,
          "--motion-direction":
            repeat && !["marquee", "crossfade", "sweep"].includes(effect) ? "alternate" : "normal",
          ...style,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}

function ScaleRevealAnimation(props: MotionProps) {
  return <Motion {...props} effect="scale" />;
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

function PreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 text-slate-900 ${wide ? "max-w-6xl px-6 py-14 sm:px-10" : "max-w-3xl p-6 sm:p-10"}`}
    >
      {children}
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

function RevealTail() {
  return <div className="h-[35svh]" aria-hidden="true" />;
}

function ScaleRevealAnimationPreview() {
  return (
    <>
      <RevealIntro />
      <PreviewFrame wide>
        <ScaleRevealAnimation>
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <ServiceContent />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-lg">
              <Photo />
            </div>
          </div>
        </ScaleRevealAnimation>
      </PreviewFrame>
      <RevealTail />
    </>
  );
}

export { ScaleRevealAnimation };
export { ScaleRevealAnimationPreview as Example };
