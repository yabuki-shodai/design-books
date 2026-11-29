"use client";

import { type ReactNode, type CSSProperties, useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import "./corporate-hero.css";

/**
 * 街と建築・全面写真
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: corporate-hero.css を同じ階層に配置。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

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

type HeroImageProps = {
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
};

type HeroNewsItem = {
  date: string;
  text: string;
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

function HeroNews({ news }: { news: HeroNewsItem }) {
  return (
    <div className="hj-news">
      <time dateTime={news.date}>{news.date.replaceAll("-", ".")}</time>
      <p>{news.text}</p>
    </div>
  );
}

function CorporateHero(
  props: HeroProps &
    HeroImageProps & {
      news: HeroNewsItem;
      animate?: boolean;
    },
) {
  return (
    <div className="hj-frame">
      <section className={`hj hj-corporate ${props.className ?? ""}`}>
        <div className="hj-stage">
          {props.animate ? (
            <Motion effect="fade" duration={900} className="hj-photo-reveal">
              <HeroPhoto {...props} />
            </Motion>
          ) : (
            <HeroPhoto {...props} />
          )}
          <HeroCopy {...props} />
        </div>
        <HeroNews news={props.news} />
      </section>
    </div>
  );
}

const samples = {
  corporate: {
    title: (
      <>
        建物をつくる。
        <br />
        街と、歩んでいく。
      </>
    ),
    subtitle: "青葉建設株式会社",
    news: { date: "2026-11-01", text: "本社事務所の移転について" },
  },
  "corporate-message": {
    title: (
      <>
        経理も、採用も。
        <br />
        相談は、顔を見て。
      </>
    ),
    subtitle: "中小企業の経営相談",
    description: "事業計画から日々の経理まで。顔の見える距離で、お手伝いします。",
  },
  manufacturing: {
    title: (
      <>
        一枚の金属から、
        <br />
        必要なかたちへ。
      </>
    ),
    subtitle: "坂本製作所",
    description: "金属プレス加工・金型設計製作",
  },
  recruitment: {
    title: (
      <>
        となりで働く、
        <br />
        次の仲間へ。
      </>
    ),
    subtitle: "青葉商事 採用情報",
    description: "新卒採用・キャリア採用",
  },
  "real-estate": {
    title: (
      <>
        庭と暮らす、
        <br />
        木の住まい。
      </>
    ),
    subtitle: "住まいの相談室",
    description: "新築・リフォームのご相談",
  },
  healthcare: {
    title: (
      <>
        いつもの不調も、
        <br />
        気になることも。
      </>
    ),
    subtitle: "あおば内科クリニック",
    description: "内科・循環器内科",
  },
  education: {
    title: (
      <>
        学びたいことを、
        <br />
        見つけに行こう。
      </>
    ),
    subtitle: "あおばビジネススクール",
    description: "社会人のための夜間・週末講座",
  },
  hotel: {
    title: (
      <>
        庭を眺めて、
        <br />
        ひと息。
      </>
    ),
    subtitle: "宿 こもれび",
  },
  restaurant: {
    title: (
      <>
        一杯に、
        <br />
        まっすぐ。
      </>
    ),
    subtitle: "麺処 こかげ",
    description: "昼 11:30–14:30　夜 17:30–20:30",
  },
  "product-launch": {
    title: (
      <>
        好きな音と、
        <br />
        出かけよう。
      </>
    ),
    subtitle: "ワイヤレスヘッドホン",
    description: "軽いつけ心地の、オーバーイヤーモデル。",
  },
};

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

function CorporateHeroPreview() {
  return <CorporateHero animate {...samples["corporate"]} {...photos.architecture}></CorporateHero>;
}

export { CorporateHero };
export { CorporateHeroPreview as Example };
