"use client";

import { useState, type ReactNode, type ComponentProps } from "react";
import { X } from "lucide-react";

/**
 * 閉じる操作
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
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

function DismissibleBanner({ title, description, className = "" }: DynamicProps) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <BannerFrame
      className={`flex items-start justify-between gap-4 border-l-4 border-[#3c6e5a] bg-[#edf4ef] px-5 py-4 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#3c6e5a]">お知らせ</p>
        <h2 className="mt-1 text-base font-semibold text-neutral-950">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-neutral-700">{description}</p>}
      </div>
      <button
        type="button"
        aria-label="お知らせを閉じる"
        onClick={() => setOpen(false)}
        className="grid size-10 shrink-0 place-items-center text-neutral-600 hover:bg-white focus-visible:outline-2"
      >
        <X aria-hidden="true" className="size-5" />
      </button>
    </BannerFrame>
  );
}

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function DismissibleBannerExample() {
  return (
    <DismissibleBanner
      {...{
        title: "会員ページを更新しました",
        description: "登録住所とお届け先を別々に保存できます。",
      }}
    />
  );
}

export { DismissibleBanner };
export { DismissibleBannerExample as Example };
