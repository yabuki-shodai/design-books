"use client";

import { useState, useRef, useEffect, type ReactNode, type CSSProperties, useId } from "react";
import { Menu, X } from "lucide-react";
import "./fullscreen-menu-animation.css";

/**
 * 全画面メニュー
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: fullscreen-menu-animation.css を同じ階層に配置。
 */

type MenuPanelProps = {
  items: {
    label: string;
    href: string;
  }[];
  label?: string;
  className?: string;
};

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

function MenuPanel({
  items,
  label = "メニュー",
  className = "",
  fullscreen = false,
}: MenuPanelProps & {
  fullscreen?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else if (dialog.current?.open) {
      dialog.current.close();
      trigger.current?.focus();
    }
  }, [open]);
  return (
    <div className={className}>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="inline-flex items-center gap-3 rounded border border-slate-300 bg-white px-4 py-3 text-sm focus-visible:outline-2 focus-visible:outline-teal-700"
      >
        <Menu aria-hidden="true" size={18} />
        {label}
      </button>
      <noscript>
        <nav aria-label={label}>
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-teal-800 underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </noscript>
      <dialog
        ref={dialog}
        aria-label={label}
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        className={`${fullscreen ? "fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none" : "m-auto w-[min(90vw,32rem)] rounded-xl"} border-0 bg-slate-950 p-7 text-white backdrop:bg-slate-950/50`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs tracking-widest text-slate-400">NAVIGATION</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="メニューを閉じる"
            className="rounded p-2 focus-visible:outline-2 focus-visible:outline-white"
          >
            <X aria-hidden="true" size={23} />
          </button>
        </div>
        {open && (
          <Motion
            group
            effect={fullscreen ? "mask" : "up"}
            staggerDelay={100}
            className="mx-auto max-w-3xl py-12"
          >
            <nav aria-label={label}>
              <ul className="space-y-6">
                {items.map((item, i) => (
                  <li data-motion-item key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-5 rounded text-2xl font-medium focus-visible:outline-2 focus-visible:outline-white sm:text-4xl"
                    >
                      <span className="text-xs text-slate-400">0{i + 1}</span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Motion>
        )}
      </dialog>
    </div>
  );
}

function FullscreenMenuAnimation(props: MenuPanelProps) {
  return <MenuPanel {...props} fullscreen />;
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

function FullscreenMenuAnimationPreview() {
  const instanceId = useId();
  return (
    <PreviewFrame wide>
      <div className="mb-14 flex flex-wrap items-center justify-between gap-6">
        <SampleHeader />
        <FullscreenMenuAnimation
          items={[
            { label: "私たちについて", href: `#${instanceId}-animation-about` },
            { label: "サービス", href: `#${instanceId}-animation-services` },
            { label: "お問い合わせ", href: `#${instanceId}-animation-contact` },
          ]}
        />
      </div>
      <CompanyCopy />
      <div className="mt-20 space-y-12">
        {["about", "services", "contact"].map((id, i) => (
          <section key={id} id={`${instanceId}-animation-${id}`}>
            <h2 className="text-xl font-semibold">
              {["私たちについて", "サービス", "お問い合わせ"][i]}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              チームの可能性を広げる仕組みを、私たちと一緒につくりませんか。
            </p>
          </section>
        ))}
      </div>
    </PreviewFrame>
  );
}

export { FullscreenMenuAnimation };
export { FullscreenMenuAnimationPreview as Example };
