"use client";

/**
 * 下部固定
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

type BannerActionProps = {
  href: string;
  label: string;
  className?: string;
};

function BannerAction({ href, label, className = "" }: BannerActionProps) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 border border-current px-4 py-2 text-sm font-medium transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${className}`}
    >
      {label}
      <span aria-hidden="true">→</span>
    </a>
  );
}

function StickyBottomBanner({
  title,
  description,
  href,
  ctaLabel,
  placement = "fixed",
  className = "",
}: ShapeProps) {
  const position = placement === "fixed" ? "fixed inset-x-0 bottom-0 z-20" : "";
  return (
    <aside
      className={`${position} border-t border-neutral-300 bg-white/95 px-4 py-3 shadow-[0_-3px_14px_rgb(0_0_0/0.08)] [padding-bottom:max(.75rem,env(safe-area-inset-bottom))] ${className}`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold">{title}</h2>
          {description && <p className="text-xs leading-5 text-neutral-600">{description}</p>}
        </div>
        <BannerAction
          href={href}
          label={ctaLabel}
          className="border-[#2e5147] bg-[#2e5147] text-white hover:bg-[#23443b]"
        />
      </div>
    </aside>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function StickyBottomBannerExample() {
  return (
    <StickyBottomBanner
      {...{
        title: "ウェブ相談の予約枠があります",
        description: "平日夜の相談もお選びいただけます。",
        href,
        ctaLabel: "予約へ",
        placement: "fixed",
      }}
    />
  );
}

export { StickyBottomBanner };
export { StickyBottomBannerExample as Example };
