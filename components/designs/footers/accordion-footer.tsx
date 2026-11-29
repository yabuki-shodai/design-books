"use client";

import { type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

/**
 * アコーディオンフッター
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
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

function AccordionFooter({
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
      className={`w-full border-t border-neutral-200 bg-neutral-50 px-6 py-10 text-neutral-800 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <FooterBrand href={brandHref}>{brand}</FooterBrand>
        </div>
        <div className="divide-y divide-neutral-200 border-y border-neutral-200 md:hidden">
          {groups.map((group) => (
            <details key={group.title} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current [&::-webkit-details-marker]:hidden">
                {group.title}
                <ChevronRight aria-hidden="true" className="size-4 group-open:rotate-90" />
              </summary>
              <nav aria-label={group.title}>
                <ul className="space-y-4 pb-5 pl-2 text-sm text-neutral-600">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={footerLinkClass}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>
          ))}
        </div>
        <div className="hidden md:block">
          <FooterGroups groups={groups} className="md:grid-cols-4" />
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

const AccordionFooterPreview = () => (
  <FooterPreviewFrame>
    <AccordionFooter />
  </FooterPreviewFrame>
);

export { AccordionFooter };
export { AccordionFooterPreview as Example };
