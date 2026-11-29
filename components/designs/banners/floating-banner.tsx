"use client";

/**
 * フローティング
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

function FloatingBanner({
  title,
  description,
  href,
  ctaLabel,
  placement = "fixed",
  className = "",
}: ShapeProps) {
  const position =
    placement === "fixed"
      ? "fixed bottom-5 right-5 z-20 max-w-[min(24rem,calc(100vw-2rem))]"
      : "ml-auto max-w-sm";
  return (
    <aside className={`${position} border border-neutral-200 bg-white p-4 shadow-lg ${className}`}>
      <p className="text-xs font-semibold text-[#38624e]">ご案内</p>
      <h2 className="mt-1 text-base font-semibold">{title}</h2>
      {description && <p className="mt-1 text-sm leading-5 text-neutral-600">{description}</p>}
      <a href={href} className="mt-3 inline-block text-sm font-medium underline underline-offset-4">
        {ctaLabel} →
      </a>
    </aside>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function FloatingBannerExample() {
  return (
    <FloatingBanner
      {...{
        title: "空き区画の見学を受付中",
        description: "現地で設備や周辺環境をご案内します。",
        href,
        ctaLabel: "見学予約",
        placement: "fixed",
      }}
    />
  );
}

export { FloatingBanner };
export { FloatingBannerExample as Example };
