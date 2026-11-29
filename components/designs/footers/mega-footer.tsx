"use client";

import { type ReactNode } from "react";

/**
 * メガフッター
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type FooterLink = {
  label: string;
  href: string;
};

type FooterLinkGroup = {
  title: string;
  links: readonly FooterLink[];
};

type Props = {
  brand?: ReactNode;
  brandHref?: string;
  links?: readonly FooterLink[];
  copyright?: string;
  className?: string;
  groups?: readonly FooterLinkGroup[];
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

function FooterGroups({
  groups,
  className = "",
}: {
  groups: readonly FooterLinkGroup[];
  className?: string;
}) {
  return (
    <div className={`grid gap-8 ${className}`}>
      {groups.map((group) => (
        <nav key={group.title} aria-label={group.title}>
          <h3 className="mb-4 text-sm font-semibold">{group.title}</h3>
          <ul className="space-y-3 text-sm opacity-80">
            {group.links.map((link) => (
              <li key={`${link.href}-${link.label}`}>
                <a href={link.href} className={footerLinkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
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

function MegaFooter({
  brand = "SDIBlog",
  brandHref = "/",
  groups = [
    {
      title: "製品",
      links: [
        {
          label: "機能",
          href: "/categories/navigation",
        },
        {
          label: "料金",
          href: "/categories/table",
        },
        {
          label: "リリース情報",
          href: "/categories/banner",
        },
      ],
    },
    {
      title: "サポート",
      links: [
        {
          label: "ドキュメント",
          href: "/categories/navigation",
        },
        {
          label: "よくある質問",
          href: "/categories/accordion",
        },
        {
          label: "お問い合わせ",
          href: "/categories/form",
        },
      ],
    },
    {
      title: "会社情報",
      links: [
        {
          label: "会社概要",
          href: "/categories/card",
        },
        {
          label: "採用情報",
          href: "/categories/form",
        },
        {
          label: "ブログ",
          href: "/categories/list",
        },
      ],
    },
    {
      title: "法的情報",
      links: [
        {
          label: "利用規約",
          href: "/categories/typography",
        },
        {
          label: "プライバシー",
          href: "/categories/typography",
        },
        {
          label: "セキュリティ",
          href: "/categories/table",
        },
      ],
    },
    {
      title: "開発者",
      links: [
        {
          label: "API",
          href: "/categories/navigation",
        },
        {
          label: "連携サービス",
          href: "/categories/card",
        },
        {
          label: "コードサンプル",
          href: "/categories/form",
        },
      ],
    },
  ],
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
    <footer className={`w-full bg-slate-950 px-6 py-14 text-slate-100 ${className}`}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[12rem_minmax(0,1fr)]">
          <FooterBrand href={brandHref}>{brand}</FooterBrand>
          <FooterGroups groups={groups} className="grid-cols-2 sm:grid-cols-3 xl:grid-cols-5" />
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

const MegaFooterPreview = () => (
  <FooterPreviewFrame>
    <MegaFooter />
  </FooterPreviewFrame>
);

export { MegaFooter };
export { MegaFooterPreview as Example };
