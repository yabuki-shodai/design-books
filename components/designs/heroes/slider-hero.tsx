"use client";

import {
  type ReactNode,
  useRef,
  useState,
  type RefObject,
  useEffect,
  type FocusEvent,
  type CSSProperties,
} from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import "./slider-hero.css";

/**
 * 宿だより・写真スライドショー
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: slider-hero.css を同じ階層に配置。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

type HeroImageProps = {
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
};

type HeroAction =
  | {
      label: string;
      href: string;
      download?: boolean;
    }
  | {
      label: string;
      onClick: () => void;
    };

type HeroProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  primaryAction?: HeroAction;
  className?: string;
  children?: ReactNode;
};

type HeroSlide = HeroImageProps & Pick<HeroProps, "title" | "subtitle" | "description">;

function HeroPhoto({ imageSrc, imageAlt, imagePosition }: HeroImageProps) {
  return (
    <Image
      className="hj-photo"
      src={imageSrc}
      alt={imageAlt}
      width={1440}
      height={960}
      sizes="(max-width: 700px) 100vw, 80vw"
      style={{ objectPosition: imagePosition }}
      unoptimized
    />
  );
}

function HeroTitle({ title, headingLevel = 1 }: HeroProps) {
  const Tag = `h${headingLevel}` as const;
  return <Tag className="hj-title">{title}</Tag>;
}

function HeroActions({ primaryAction: a }: Pick<HeroProps, "primaryAction">) {
  return (
    a && (
      <div className="hj-actions">
        {"href" in a ? (
          <a href={a.href} download={a.download} className="hj-link">
            {a.label}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        ) : (
          <button type="button" onClick={a.onClick} className="hj-link">
            {a.label}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        )}
      </div>
    )
  );
}

function HeroCopy(props: HeroProps) {
  return (
    <div className="hj-copy">
      {props.subtitle && <p className="hj-caption">{props.subtitle}</p>}
      <HeroTitle {...props} />
      {props.description && <p className="hj-description">{props.description}</p>}
      <HeroActions primaryAction={props.primaryAction} />
    </div>
  );
}

function useCarouselPlayback(
  root: RefObject<HTMLElement | null>,
  {
    enabled = false,
    interval = 5000,
    resetKey,
    blocked = false,
    advance,
  }: {
    enabled?: boolean;
    interval?: number;
    resetKey: number;
    blocked?: boolean;
    advance: () => void;
  },
) {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [activity, setActivity] = useState({ visible: false, reduced: true, thumbnail: true });
  const next = useRef(advance);
  const remaining = useRef(interval);
  const delay = Number.isFinite(interval) ? Math.max(1000, interval) : 5000;
  useEffect(() => {
    next.current = advance;
  }, [advance]);
  useEffect(() => {
    const element = root.current;
    if (!element || element.closest("[inert]")) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const update = () =>
      setActivity({
        visible: inView && document.visibilityState === "visible",
        reduced: media.matches,
        thumbnail: false,
      });
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0.05 },
    );
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    media.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      media.removeEventListener("change", update);
    };
  }, [root]);
  useEffect(() => {
    remaining.current = delay;
  }, [resetKey, delay]);
  const playing =
    enabled &&
    !paused &&
    !hovered &&
    !focused &&
    !blocked &&
    activity.visible &&
    !activity.reduced &&
    !activity.thumbnail;
  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    const timer = window.setTimeout(
      () => {
        remaining.current = delay;
        next.current();
      },
      Math.max(0, remaining.current),
    );
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - start));
    };
  }, [playing, resetKey, delay]);
  return {
    playing,
    paused,
    reduced: activity.reduced,
    thumbnail: activity.thumbnail,
    visible: activity.visible,
    animationAllowed:
      !paused &&
      !hovered &&
      !focused &&
      activity.visible &&
      !activity.reduced &&
      !activity.thumbnail,
    toggle: () => setPaused((value) => !value),
    setPaused,
    interactionProps: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: (event: FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      },
    },
  };
}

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

function RotatingContent({
  items,
  interval = 5000,
  className = "",
  image = false,
  iconControls = false,
}: {
  items: ReactNode[];
  interval?: number;
  className?: string;
  image?: boolean;
  iconControls?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { playing, paused, toggle, setPaused } = useCarouselPlayback(ref, {
    enabled: items.length > 1,
    interval,
    resetKey: index,
    advance: () => setIndex((i) => (i + 1) % items.length),
  });
  return (
    <div ref={ref} className={className}>
      <noscript>
        {items.map((item, i) => (
          <div key={i} className="mb-6">
            {item}
          </div>
        ))}
      </noscript>
      <div className="grid" aria-live="off">
        {items.map((item, i) => (
          <div
            key={i}
            aria-hidden={i !== index}
            className="col-start-1 row-start-1 min-w-0 transition-opacity duration-1000 motion-reduce:transition-none"
            style={{ opacity: i === index ? 1 : 0, pointerEvents: i === index ? "auto" : "none" }}
          >
            {i === index && !image ? (
              <Motion key={`${index}-${i}`} effect="fade" duration={image ? 1000 : 500}>
                {item}
              </Motion>
            ) : (
              item
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          aria-label="前の内容"
          title="前の内容"
          onClick={() => {
            setIndex((i) => (i - 1 + items.length) % items.length);
            setPaused(true);
          }}
          className="rounded border border-slate-300 px-3 py-2 text-xs focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          {iconControls ? <ChevronLeft aria-hidden="true" className="size-4" /> : "前へ"}
        </button>
        <span className="text-xs tabular-nums text-slate-500">
          {index + 1} / {items.length}
        </span>
        <button
          type="button"
          aria-label="次の内容"
          title="次の内容"
          onClick={() => {
            setIndex((i) => (i + 1) % items.length);
            setPaused(true);
          }}
          className="rounded border border-slate-300 px-3 py-2 text-xs focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          {iconControls ? <ChevronRight aria-hidden="true" className="size-4" /> : "次へ"}
        </button>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={paused}
          aria-label={paused ? "自動切り替えを再開" : "自動切り替えを停止"}
          title={paused ? "自動切り替えを再開" : "自動切り替えを停止"}
          className="rounded border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          {iconControls ? (
            paused ? (
              <Play aria-hidden="true" className="size-4" />
            ) : (
              <Pause aria-hidden="true" className="size-4" />
            )
          ) : paused ? (
            "自動切り替えを再開"
          ) : (
            "自動切り替えを停止"
          )}
          <span className="sr-only">{playing ? "再生中" : "停止中"}</span>
        </button>
      </div>
    </div>
  );
}

function SliderHero({
  slides,
  staticPreview = false,
  interval = 6000,
  headingLevel = 1,
  className = "",
}: {
  slides: HeroSlide[];
  staticPreview?: boolean;
  interval?: number;
  headingLevel?: HeroProps["headingLevel"];
  className?: string;
}) {
  const items = slides.map((slide, index) => (
    <div className="hj-slide" key={index}>
      <HeroPhoto {...slide} />
      <HeroCopy {...slide} headingLevel={headingLevel} />
    </div>
  ));
  return (
    <div className="hj-frame">
      <section className={`hj hj-slider ${className}`} aria-label="季節の宿だより">
        {staticPreview ? (
          items[0]
        ) : (
          <RotatingContent
            items={items}
            interval={interval}
            image
            iconControls
            className="hj-slideshow"
          />
        )}
      </section>
    </div>
  );
}

const photos = {
  architecture: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/architecture.jpg",
    imageAlt: "空に向かって伸びる建築物",
  },
  factory: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/factory.jpg",
    imageAlt: "プレス機を備えた製造設備",
  },
  people: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/colleagues.jpg",
    imageAlt: "資料を囲み、職場で話し合う人たち",
  },
  house: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/house.jpg",
    imageAlt: "庭の緑に囲まれた日本家屋",
  },
  ryokan: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/shoji-room.jpg",
    imageAlt: "障子越しに紅葉と庭を望む、静かな和室",
  },
  classroom: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/classroom.jpg",
    imageAlt: "教室で課題に取り組む受講生たち",
  },
  product: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/product.jpg",
    imageAlt: "白いワイヤレスヘッドホン",
  },
  travel: {
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/heroes/travel.jpg",
    imageAlt: "木々の向こうに見える富士山",
  },
};

const slides: HeroSlide[] = [
  {
    ...photos.ryokan,
    title: (
      <>
        庭を眺めて、
        <br />
        のんびりと。
      </>
    ),
    subtitle: "宿 こもれび",
  },
  {
    ...photos.house,
    title: (
      <>
        庭を眺めて、
        <br />
        季節を感じる。
      </>
    ),
    subtitle: "宿 こもれび",
  },
];

function SliderHeroPreview() {
  return <SliderHero slides={slides} />;
}

export { SliderHero };
export type { HeroSlide };
export { SliderHeroPreview as Example };
