"use client";

import { type ReactNode, useState, useRef, useEffect } from "react";
import { Layers, ArrowUpRight, ChartNoAxesCombined, Check } from "lucide-react";
import Image from "next/image";

/**
 * カーテン画面切り替え
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

type PageTransitionProps = {
  pages: {
    label: string;
    content: ReactNode;
  }[];
  duration?: number;
  disabled?: boolean;
  className?: string;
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

function motionFrames(effect: MotionEffect, distance = 28, scale = 0.92): Keyframe[] {
  const frames: Record<MotionEffect, Keyframe[]> = {
    layer: [
      { opacity: 0, transform: "translateY(-60px) rotateX(35deg)" },
      { opacity: 1, transform: "translateY(0) rotateX(8deg)" },
    ],
    backgroundZoom: [{ transform: "scale(1)" }, { transform: "scale(1.12)" }],
    fade: [{ opacity: 0 }, { opacity: 1 }],
    up: [
      { opacity: 0, transform: `translateY(${distance}px)` },
      { opacity: 1, transform: "translateY(0)" },
    ],
    left: [
      { opacity: 0, transform: `translateX(-${distance}px)` },
      { opacity: 1, transform: "translateX(0)" },
    ],
    right: [
      { opacity: 0, transform: `translateX(${distance}px)` },
      { opacity: 1, transform: "translateX(0)" },
    ],
    zoom: [
      { transform: `scale(${scale})`, opacity: 0 },
      { transform: "scale(1)", opacity: 1 },
    ],
    mask: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }],
    blur: [
      { opacity: 0, filter: "blur(7px)" },
      { opacity: 1, filter: "blur(0)" },
    ],
    scale: [
      { transform: `scaleY(${scale})`, opacity: 0 },
      { transform: "scaleY(1)", opacity: 1 },
    ],
    line: [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
    pan: [
      { transform: "scale(1.12) translateX(-4%)" },
      { transform: "scale(1.12) translateX(4%)" },
    ],
    float: [
      { transform: "translateY(0) rotate(-2deg)" },
      { transform: `translateY(-${distance}px) rotate(2deg)` },
    ],
    draw: [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
    curtain: [{ clipPath: "inset(0 50% 0 50%)" }, { clipPath: "inset(0 0 0 0)" }],
    circle: [{ clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)" }],
    gray: [{ filter: "grayscale(1)" }, { filter: "grayscale(0)" }],
    overlay: [{ transform: "translateX(0)" }, { transform: "translateX(101%)" }],
    sweep: [{ transform: "translateX(-110%)" }, { transform: "translateX(110%)" }],
    rotate: [{ transform: "rotate(-5deg) scale(.95)" }, { transform: "rotate(0deg) scale(1)" }],
    pulse: [
      { opacity: 0.3, transform: "scale(.9)" },
      { opacity: 1, transform: "scale(1.08)" },
    ],
    marquee: [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
    morph: [
      { borderRadius: "35% 65% 60% 40% / 40% 40% 60% 60%" },
      { borderRadius: "65% 35% 35% 65% / 60% 65% 35% 40%" },
    ],
    crossfade: [
      { opacity: 0 },
      { opacity: 1, offset: 0.2 },
      { opacity: 1, offset: 0.7 },
      { opacity: 0 },
    ],
  };
  return frames[effect];
}

function PageTransition({
  pages,
  duration = 650,
  disabled = false,
  className = "",
  effect = "fade",
}: PageTransitionProps & {
  effect?: MotionEffect;
}) {
  const [index, setIndex] = useState(0);
  const stage = useRef<HTMLElement>(null);
  const previous = useRef(index);
  useEffect(() => {
    if (previous.current === index) return;
    previous.current = index;
    const node = stage.current;
    if (!node) return;
    node.focus({ preventScroll: true });
    if (disabled || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = node.animate(motionFrames(effect, 50), {
      duration,
      easing: "cubic-bezier(.22,1,.36,1)",
      fill: "both",
    });
    return () => animation.cancel();
  }, [index, effect, duration, disabled]);
  return (
    <div className={className}>
      <noscript>
        {pages.map((page) => (
          <section key={page.label}>
            <h2>{page.label}</h2>
            {page.content}
          </section>
        ))}
      </noscript>
      <nav aria-label="プレビュー内の画面切り替え" className="mb-6 flex flex-wrap gap-3">
        {pages.map((p, i) => (
          <button
            key={p.label}
            type="button"
            aria-current={index === i ? "page" : undefined}
            onClick={() => setIndex(i)}
            className={`rounded-full border px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${index === i ? "border-teal-800 bg-teal-800 text-white" : "border-slate-200 bg-white text-slate-700"}`}
          >
            {p.label}
          </button>
        ))}
      </nav>
      <section
        ref={stage}
        tabIndex={-1}
        aria-label={pages[index]?.label}
        className="min-h-80 overflow-hidden rounded-xl bg-stone-50 p-6 focus-visible:outline-2 focus-visible:outline-teal-700 sm:p-10"
      >
        {pages[index]?.content}
      </section>
    </div>
  );
}

function PageCurtainTransition(props: PageTransitionProps) {
  return <PageTransition {...props} effect="curtain" />;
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

function PageCurtainTransitionPreview() {
  return (
    <PreviewFrame wide>
      <PageCurtainTransition
        pages={[
          { label: "会社紹介", content: <CompanyCopy /> },
          {
            label: "サービス",
            content: (
              <div className="grid items-center gap-8 md:grid-cols-2">
                <ServiceContent />
                <ProductScreen compact />
              </div>
            ),
          },
          {
            label: "チーム",
            content: (
              <div>
                <h2 className="mb-6 text-2xl font-semibold">一人ひとりの力を、未来へ。</h2>
                <div className="aspect-[16/7] overflow-hidden rounded-lg">
                  <Photo src={sampleImages[2]} />
                </div>
              </div>
            ),
          },
        ]}
      />
    </PreviewFrame>
  );
}

export { PageCurtainTransition };
export { PageCurtainTransitionPreview as Example };
