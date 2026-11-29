"use client";

/**
 * 上部固定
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

type ShapeProps = BannerBaseProps & {
  href: string;
  ctaLabel: string;
  placement?: "static" | "fixed";
};

function StickyTopBanner({
  title,
  description,
  href,
  ctaLabel,
  placement = "fixed",
  className = "",
}: ShapeProps) {
  const position = placement === "fixed" ? "fixed inset-x-0 top-0 z-20" : "";
  return (
    <aside
      className={`${position} border-b border-[#c8d6d2] bg-[#eaf2ef] px-4 py-3 text-[#1e4037] ${className}`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="text-xs font-bold">お知らせ</span>
          <div>
            <h2 className="text-sm font-semibold">{title}</h2>
            {description && <p className="text-xs leading-5 text-[#506b62]">{description}</p>}
          </div>
        </div>
        <a href={href} className="shrink-0 text-sm font-semibold underline underline-offset-4">
          {ctaLabel}
        </a>
      </div>
    </aside>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function StickyTopBannerExample() {
  return (
    <StickyTopBanner
      {...{
        title: "棚卸しに伴う出荷休止のお知らせ",
        description: "6月28日は出荷を休止します。",
        href,
        ctaLabel: "詳細",
        placement: "fixed",
      }}
    />
  );
}

export { StickyTopBanner };
export { StickyTopBannerExample as Example };
