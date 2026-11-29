"use client";

import { type ReactNode } from "react";

/**
 * メディアフッター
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

function MediaFooter({
  brand = "SDIBlog",
  brandHref = "/",
  groups = [
    {
      title: "ニュース",
      links: [
        {
          label: "新着",
          href: "/categories/list",
        },
        {
          label: "特集",
          href: "/categories/card",
        },
      ],
    },
    {
      title: "デザイン",
      links: [
        {
          label: "インタビュー",
          href: "/categories/list",
        },
        {
          label: "制作事例",
          href: "/categories/card",
        },
      ],
    },
    {
      title: "連載",
      links: [
        {
          label: "UIの基本",
          href: "/categories/layout",
        },
        {
          label: "開発ノート",
          href: "/categories/form",
        },
      ],
    },
    {
      title: "運営",
      links: [
        {
          label: "運営会社",
          href: "/categories/card",
        },
        {
          label: "広告掲載",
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
    <footer
      className={`w-full border-t-4 border-neutral-900 bg-white px-6 py-10 text-neutral-800 ${className}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 border-b-4 border-double border-neutral-300 pb-6">
          <FooterBrand href={brandHref}>{brand}</FooterBrand>
        </div>
        <FooterGroups groups={groups} className="grid-cols-2 md:grid-cols-4" />
        <div className="mt-10 space-y-5 border-t border-neutral-200 pt-6">
          <FooterLinks links={links} />
          <small className="block text-xs text-neutral-500">{copyright}</small>
        </div>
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

const MediaFooterPreview = () => (
  <FooterPreviewFrame>
    <MediaFooter />
  </FooterPreviewFrame>
);

export { MediaFooter };
export { MediaFooterPreview as Example };
