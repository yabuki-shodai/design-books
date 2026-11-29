"use client";

import { useState, type ReactNode, type ComponentProps } from "react";
import { Check, Copy } from "lucide-react";

/**
 * クーポンコピー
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

// Enhances visible server-rendered content. No JS or reduced motion leaves readable final content.

function CopyCouponBanner({
  title,
  description,
  couponCode = "KURASHI10",
  className = "",
}: DynamicProps & {
  couponCode?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const copy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(couponCode);
      setCopied(true);
      setFailed(false);
    } catch {
      setCopied(false);
      setFailed(true);
    }
  };
  return (
    <BannerFrame
      className={`flex flex-col gap-4 border-2 border-dashed border-[#a8503a] bg-[#fff6ed] px-5 py-5 text-[#3e3029] sm:flex-row sm:items-center sm:justify-between sm:px-8 ${className}`}
    >
      <div>
        <p className="text-xs font-semibold text-[#8c4634]">クーポンをご利用ください</p>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm leading-6 text-[#68574d]">{description}</p>}
      </div>
      <div className="flex items-center gap-3">
        <code className="border border-dashed border-[#9a664e] bg-white px-4 py-2 font-mono text-base font-bold tracking-wider">
          {couponCode}
        </code>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 items-center gap-2 border border-[#78452f] px-4 py-2 text-sm font-medium hover:bg-[#f9eadf] focus-visible:outline-2"
        >
          <span className="sr-only">クーポンコード </span>
          {copied ? (
            <Check aria-hidden="true" className="size-4" />
          ) : (
            <Copy aria-hidden="true" className="size-4" />
          )}
          {copied ? "コピー済み" : "コピー"}
        </button>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {failed ? "コピーできませんでした" : copied ? "クーポンコードをコピーしました" : ""}
      </span>
    </BannerFrame>
  );
}

function CopyCouponBannerExample() {
  return (
    <CopyCouponBanner
      {...{
        title: "初回のお買い物に使えるクーポン",
        description: "注文手続きのクーポン欄に貼り付けてください。",
        couponCode: "FIRST10",
      }}
    />
  );
}

export { CopyCouponBanner };
export { CopyCouponBannerExample as Example };
