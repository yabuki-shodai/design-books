"use client";

import { type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * CTAフッター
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
  action?: FooterLink;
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

function FooterBottom({ copyright, links }: { copyright: string; links?: readonly FooterLink[] }) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-current/15 pt-6 text-xs opacity-75">
      <small className="text-xs">{copyright}</small>
      {links && <FooterLinks links={links} label="法的情報" />}
    </div>
  );
}

function CtaFooter({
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
  action = {
    label: "お問い合わせ",
    href: "/categories/form",
  },
  className = "",
}: Props = {}) {
  return (
    <footer className={`w-full bg-neutral-900 px-6 py-12 text-white ${className}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-8 border-b border-white/20 pb-10">
          <FooterBrand href={brandHref}>{brand}</FooterBrand>
          <a
            href={action.href}
            className={`inline-flex items-center gap-8 rounded-full bg-white px-6 py-4 text-lg font-medium text-neutral-900 ${footerLinkClass}`}
          >
            {action.label}
            <ArrowUpRight aria-hidden="true" className="size-5" />
          </a>
        </div>
        <FooterLinks links={links} />
        <FooterBottom copyright={copyright} />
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

const CtaFooterPreview = () => (
  <FooterPreviewFrame>
    <CtaFooter />
  </FooterPreviewFrame>
);

export { CtaFooter };
export { CtaFooterPreview as Example };
