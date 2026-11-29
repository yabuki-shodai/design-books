"use client";

import { type ReactNode, useRef, type CSSProperties, useId } from "react";
import Image from "next/image";
import { Layers, ArrowUpRight } from "lucide-react";
import "./card-content-reveal.css";

/**
 * 補足情報が現れるカード
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: card-content-reveal.css を同じ階層に配置。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  children?: ReactNode;
  className?: string;
  duration?: number;
  disabled?: boolean;
  src?: string;
  alt?: string;
};

type CardEffect =
  | "lift"
  | "border"
  | "icon"
  | "arrow"
  | "fill"
  | "underline"
  | "tilt"
  | "spotlight"
  | "content"
  | "image";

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

function ServiceCard({
  effect,
  title,
  description,
  href,
  children,
  className = "",
  duration = 350,
  disabled = false,
  src,
  alt = "サービスのイメージ",
}: ServiceCardProps & {
  effect: CardEffect;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <a
      ref={ref}
      href={href}
      data-card-effect={effect}
      data-disabled={disabled}
      className={`animation-service-card group ${className}`}
      style={{ "--animation-duration": `${duration}ms` } as CSSProperties}
      onPointerMove={
        effect === "tilt" || effect === "spotlight"
          ? (event) => {
              if (
                disabled ||
                event.pointerType !== "mouse" ||
                matchMedia("(prefers-reduced-motion: reduce)").matches
              )
                return;
              const node = ref.current;
              if (!node) return;
              const r = node.getBoundingClientRect();
              const x = (event.clientX - r.left) / r.width,
                y = (event.clientY - r.top) / r.height;
              node.style.setProperty("--pointer-x", `${x * 100}%`);
              node.style.setProperty("--pointer-y", `${y * 100}%`);
              node.style.setProperty("--tilt-x", `${(y - 0.5) * -7}deg`);
              node.style.setProperty("--tilt-y", `${(x - 0.5) * 7}deg`);
            }
          : undefined
      }
      onPointerLeave={() => {
        ref.current?.style.setProperty("--tilt-x", "0deg");
        ref.current?.style.setProperty("--tilt-y", "0deg");
      }}
    >
      {src && (
        <div className="animation-card-image mb-6 aspect-[16/9] overflow-hidden rounded-md">
          <Photo src={src} alt={alt} />
        </div>
      )}
      <Layers aria-hidden="true" className="animation-card-icon mb-7 size-8 text-teal-800" />
      <h3 className="animation-card-title relative inline-block text-xl font-semibold leading-snug">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
      {children && (
        <div className="animation-card-extra mt-4 text-sm leading-7 text-slate-600">{children}</div>
      )}
      <span className="mt-7 flex items-center justify-between text-sm font-medium text-teal-800">
        詳しく見る
        <ArrowUpRight aria-hidden="true" className="animation-card-arrow size-5" />
      </span>
    </a>
  );
}

function CardContentReveal(props: ServiceCardProps) {
  return <ServiceCard {...props} effect="content" />;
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

function CardContentRevealPreview() {
  const instanceId = useId();
  return (
    <PreviewFrame>
      <CardContentReveal
        title="チームの情報を、ひとつに。"
        description="必要な情報を整理し、次のアクションまで迷わず進めます。"
        href={`#${instanceId}-animation-service-detail`}
      >
        料金・導入時期など、担当者がお客様の状況に合わせてご案内します。
      </CardContentReveal>
      <section
        id={`${instanceId}-animation-service-detail`}
        className="mt-16 border-t border-slate-200 pt-7"
      >
        <h2 className="text-lg font-semibold">チームで使える情報基盤</h2>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          情報共有から進捗確認まで、ひとつの場所でつながります。
        </p>
      </section>
    </PreviewFrame>
  );
}

export { CardContentReveal };
export { CardContentRevealPreview as Example };
