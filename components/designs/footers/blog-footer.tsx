"use client";

import { type ReactNode } from "react";

/**
 * ブログフッター
 * React・TypeScript・Tailwind CSS を使用。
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
  categories?: readonly FooterLink[];
  author?: {
    name: string;
    initials: string;
    role: string;
  };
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

function BlogFooter({
  brand = "SDIBlog",
  brandHref = "/",
  categories = [
    {
      label: "デザイン",
      href: "/categories/layout",
    },
    {
      label: "開発",
      href: "/categories/form",
    },
    {
      label: "仕事",
      href: "/categories/table",
    },
  ],
  author = {
    name: "yabuki shodai",
    initials: "YS",
    role: "UIデザインとWeb開発について書いています。",
  },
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
  className = "",
}: Props = {}) {
  return (
    <footer
      className={`w-full border-t border-neutral-200 bg-neutral-50 px-6 py-12 text-neutral-700 ${className}`}
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <FooterBrand href={brandHref}>{brand}</FooterBrand>
            <FooterLinks
              links={categories}
              label="記事カテゴリ"
              className="gap-3 [&_a]:inline-block [&_a]:rounded-full [&_a]:border [&_a]:border-neutral-300 [&_a]:px-3 [&_a]:py-1"
            />
          </div>
          <div className="flex items-center gap-4 rounded-xl border border-neutral-200 bg-white p-5">
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-sm font-semibold"
            >
              {author.initials}
            </span>
            <div>
              <p className="font-medium">{author.name}</p>
              <p className="mt-1 text-xs leading-5 text-neutral-500">{author.role}</p>
            </div>
          </div>
        </div>
        <FooterBottom copyright={copyright} links={links} />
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

const BlogFooterPreview = () => (
  <FooterPreviewFrame>
    <BlogFooter />
  </FooterPreviewFrame>
);

export { BlogFooter };
export { BlogFooterPreview as Example };
