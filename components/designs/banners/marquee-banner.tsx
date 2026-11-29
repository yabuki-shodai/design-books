"use client";

import { useState, type ReactNode, type ComponentProps } from "react";
import { Play, Pause } from "lucide-react";
import styles from "./marquee-banner.module.css";

/**
 * 文字スクロール
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * CSS: marquee-banner.module.css を同じ階層に配置。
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

function BannerFrame({
  children,
  className = "",
  ...sectionProps
}: {
  children: ReactNode;
} & Omit<ComponentProps<"section">, "children" | "className"> & {
    className?: string;
  }) {
  return (
    <section {...sectionProps} className={`w-full ${className}`}>
      {children}
    </section>
  );
}

function MarqueeBanner({ title, description, className = "" }: DynamicProps) {
  const [paused, setPaused] = useState(false);
  const message = description ? `${title}　｜　${description}` : title;
  return (
    <BannerFrame
      className={`${styles.marquee} ${paused ? styles.marqueePaused : ""} border-y border-[#c8d6df] bg-[#eaf1f5] py-3 text-[#223f52] ${className}`}
      aria-label={message}
    >
      <div className="flex items-center gap-3 px-3 sm:px-5">
        <div className={`${styles.marquee} min-w-0 flex-1`}>
          <div className={styles.marqueeTrack} aria-hidden="true">
            <span className="px-6 text-base font-semibold">{message}　　・　　</span>
            <span className="px-6 text-base font-semibold">{message}　　・　　</span>
          </div>
        </div>
        <button
          type="button"
          aria-label={paused ? "文字の移動を再開" : "文字の移動を停止"}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
          className="grid size-10 shrink-0 place-items-center border border-[#9fb4c0] bg-white text-[#284b5e] focus-visible:outline-2"
        >
          {paused ? (
            <Play aria-hidden="true" className="size-4" />
          ) : (
            <Pause aria-hidden="true" className="size-4" />
          )}
        </button>
      </div>
      <span className="sr-only">{message}</span>
    </BannerFrame>
  );
}

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function MarqueeBannerExample() {
  return (
    <MarqueeBanner
      {...{
        title: "オンラインストアは通常どおり営業しています",
        description: "ご注文品は3営業日以内に発送します。",
      }}
    />
  );
}

export { MarqueeBanner };
export { MarqueeBannerExample as Example };
