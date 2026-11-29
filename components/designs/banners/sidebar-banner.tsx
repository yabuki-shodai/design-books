"use client";

/**
 * サイドバー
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

function SidebarBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <aside className={`w-full max-w-sm border-l-4 border-[#596f82] bg-[#f0f3f5] p-5 ${className}`}>
      <p className="text-xs font-semibold text-[#465e73]">SIDEBAR</p>
      <h2 className="mt-2 text-lg font-semibold leading-snug">{title}</h2>
      {description && <p className="mt-2 text-sm leading-6 text-neutral-600">{description}</p>}
      <a
        href={href}
        className="mt-4 inline-block text-sm font-semibold text-[#375a73] underline underline-offset-4"
      >
        {ctaLabel} →
      </a>
    </aside>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function SidebarBannerExample() {
  return (
    <SidebarBanner
      {...{
        title: "お住まいの地域の配送日数",
        description: "郵便番号から目安をお調べいただけます。",
        href,
        ctaLabel: "配送日数を調べる",
      }}
    />
  );
}

export { SidebarBanner };
export { SidebarBannerExample as Example };
