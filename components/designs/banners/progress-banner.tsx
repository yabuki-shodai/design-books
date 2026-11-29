"use client";

import { type ReactNode, type ComponentProps } from "react";

/**
 * 進捗表示
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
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

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function ProgressBanner({
  title,
  description,
  progress = 68,
  className = "",
}: DynamicProps & {
  progress?: number;
}) {
  const safeProgress = Math.min(100, Math.max(0, Number.isFinite(progress) ? progress : 0));
  return (
    <BannerFrame
      className={`grid gap-4 border border-[#ccdbd3] bg-[#f1f6f2] px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#496b57]">今月の目標</p>
        <h2 className="mt-1 text-lg font-semibold text-[#243d2e]">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#53695b]">{description}</p>}
        <div className="mt-3 flex items-center gap-3">
          <progress
            aria-label="目標達成率"
            value={safeProgress}
            max={100}
            className="h-2 w-full accent-[#4d795a]"
          />
          <span className="shrink-0 text-sm font-semibold tabular-nums">{safeProgress}%</span>
        </div>
      </div>
      <div className="grid size-16 place-items-center rounded-full border-[5px] border-[#9bb59f] text-sm font-semibold text-[#34533d]">
        {safeProgress}%
      </div>
    </BannerFrame>
  );
}

function ProgressBannerExample() {
  return (
    <ProgressBanner
      {...{
        title: "町の花壇を整備しています",
        description: "活動予定日までに、苗の準備を進めています。",
        progress: 68,
      }}
    />
  );
}

export { ProgressBanner };
export { ProgressBannerExample as Example };
