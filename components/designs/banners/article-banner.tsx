"use client";

/**
 * 記事内誘導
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

function InlineBanner({ title, description, href, ctaLabel, className = "" }: ShapeProps) {
  return (
    <aside
      className={`my-8 grid gap-4 border-y-2 border-[#bec6cf] py-5 sm:grid-cols-[1fr_auto] sm:items-center ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#516579]">関連記事</p>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
        {description && (
          <p className="mt-1 max-w-3xl text-sm leading-6 text-neutral-600">{description}</p>
        )}
      </div>
      <a
        href={href}
        className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#284763] underline underline-offset-4"
      >
        {ctaLabel}
        <span aria-hidden="true">→</span>
      </a>
    </aside>
  );
}

const href = "/categories/banner";

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function ArticleBannerExample() {
  return (
    <InlineBanner
      {...{
        title: "初めての方へ、注文からお届けまで",
        description: "支払い方法や返品の条件もまとめています。",
        href,
        ctaLabel: "ご利用ガイドを読む",
      }}
    />
  );
}

export { InlineBanner };
export { ArticleBannerExample as Example };
export { InlineBanner as ArticleBanner };
