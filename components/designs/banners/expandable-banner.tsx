"use client";

import { useState, type ReactNode, type ComponentProps, useId } from "react";

/**
 * 展開表示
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

function ExpandableBanner({ title, description, className = "" }: DynamicProps) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  return (
    <BannerFrame className={`border border-neutral-200 bg-white p-5 ${className}`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          {description && <p className="mt-1 text-sm leading-6 text-neutral-600">{description}</p>}
        </div>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={expanded ? detailsId : undefined}
          onClick={() => setExpanded((value) => !value)}
          className="min-h-10 shrink-0 text-left text-sm font-semibold text-[#315b73] underline underline-offset-4 focus-visible:outline-2"
        >
          {expanded ? "閉じる" : "詳細を表示"}
        </button>
      </div>
      {expanded && (
        <div
          id={detailsId}
          className="mt-4 border-t border-neutral-200 pt-4 text-sm leading-6 text-neutral-700"
        >
          料金やご利用条件など、判断に必要な内容をここに表示します。内容を確認してから次の手続きへ進めます。
        </div>
      )}
    </BannerFrame>
  );
}

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function ExpandableBannerExample() {
  return (
    <ExpandableBanner
      {...{
        title: "夏季休業中のサポート窓口",
        description: "受付時間と休業中の対応についてご案内します。",
      }}
    />
  );
}

export { ExpandableBanner };
export { ExpandableBannerExample as Example };
