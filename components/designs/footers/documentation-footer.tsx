"use client";

import { type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

/**
 * ドキュメントフッター
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type FooterLink = {
  label: string;
  href: string;
};

type Props = {
  brand?: ReactNode;
  brandHref?: string;
  links?: readonly FooterLink[];
  copyright?: string;
  className?: string;
  previous?: FooterLink;
  next?: FooterLink;
  version?: string;
};

const footerLinkClass =
  "rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

function FooterBrand({ children, href = "/" }: { children: ReactNode; href?: string }) {
  return (
    <a
      href={href}
      className={`inline-block text-xl font-semibold tracking-tight ${footerLinkClass}`}
    >
      {children}
    </a>
  );
}

function FooterLinks({
  links,
  label = "フッターナビゲーション",
  className = "",
}: {
  links: readonly FooterLink[];
  label?: string;
  className?: string;
}) {
  return (
    <nav aria-label={label}>
      <ul className={`flex flex-wrap gap-x-6 gap-y-3 text-sm ${className}`}>
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <a href={link.href} className={footerLinkClass}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function DocumentationFooter({
  brand = "SDIBlog",
  brandHref = "/",
  links = [
    {
      label: "会社概要",
      href: "/categories/card",
    },
    {
      label: "お問い合わせ",
      href: "/categories/form",
    },
    {
      label: "プライバシーポリシー",
      href: "/categories/typography",
    },
  ],
  copyright = "© 2026 SDIBlog",
  previous = {
    label: "インストール",
    href: "/categories/form",
  },
  next = {
    label: "基本的な使い方",
    href: "/categories/navigation",
  },
  version = "v2.4",
  className = "",
}: Props = {}) {
  return (
    <footer
      className={`w-full border-t border-neutral-200 bg-white px-6 py-10 text-neutral-700 ${className}`}
    >
      <div className="mx-auto max-w-5xl">
        <nav aria-label="ドキュメントの前後のページ" className="mb-10 grid gap-4 sm:grid-cols-2">
          <a
            href={previous.href}
            className={`rounded-lg border border-neutral-200 p-5 ${footerLinkClass}`}
          >
            <span className="mb-2 block text-xs text-neutral-500">前のページ</span>
            <span className="flex items-center gap-2">
              <ChevronRight aria-hidden="true" className="size-4 rotate-180" />
              {previous.label}
            </span>
          </a>
          <a
            href={next.href}
            className={`rounded-lg border border-neutral-200 p-5 text-right ${footerLinkClass}`}
          >
            <span className="mb-2 block text-xs text-neutral-500">次のページ</span>
            <span className="flex items-center justify-end gap-2">
              {next.label}
              <ChevronRight aria-hidden="true" className="size-4" />
            </span>
          </a>
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <FooterBrand href={brandHref}>{brand}</FooterBrand>
            <span className="rounded border border-neutral-200 px-2 py-1 text-xs">{version}</span>
          </div>
          <FooterLinks links={links} />
        </div>
        <small className="mt-6 block text-xs text-neutral-500">{copyright}</small>
      </div>
    </footer>
  );
}

function FooterPreviewFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full flex-col justify-end bg-white [[inert]_&]:min-h-0">
      {children}
    </div>
  );
}

const DocumentationFooterPreview = () => (
  <FooterPreviewFrame>
    <DocumentationFooter />
  </FooterPreviewFrame>
);

export { DocumentationFooter };
export { DocumentationFooterPreview as Example };
