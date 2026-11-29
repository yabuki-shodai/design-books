"use client";

import { type ReactNode, type CSSProperties, useRef, useEffect } from "react";
import Image from "next/image";
import "./image-overlay-reveal.css";

/**
 * 写真の幕移動
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: image-overlay-reveal.css を同じ階層に配置。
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

type ImageAnimationProps = Omit<MotionProps, "children"> & {
  src: string;
  alt: string;
};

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

function ImageOverlayReveal({ src, alt, className = "", ...props }: ImageAnimationProps) {
  return (
    <div className={`relative aspect-[3/2] overflow-hidden rounded-lg ${className}`}>
      <Photo src={src} alt={alt} />
      <Motion
        {...props}
        effect="overlay"
        className="pointer-events-none absolute inset-0 translate-x-[101%] bg-teal-800"
      >
        <span />
      </Motion>
    </div>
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

function ImageOverlayRevealPreview() {
  return (
    <PreviewFrame wide>
      <figure>
        <ImageOverlayReveal src={sampleImages[1]} alt="自然光が差し込むオフィスを描いたイラスト" />
        <figcaption className="mt-6 text-sm text-slate-600">
          人とアイデアが集まる、心地よい場所を。私たちが考えるワークスペースのイメージです。
        </figcaption>
      </figure>
    </PreviewFrame>
  );
}

export { ImageOverlayReveal };
export { ImageOverlayRevealPreview as Example };
