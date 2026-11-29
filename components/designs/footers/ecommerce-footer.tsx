"use client";

import { type ReactNode } from "react";
import { Truck, CreditCard, RotateCcw } from "lucide-react";

/**
 * ECサイトフッター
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
  services?: readonly {
    title: string;
    text: string;
  }[];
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

function EcommerceFooter({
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
  services = [
    {
      title: "配送",
      text: "5,000円以上のご注文で送料無料",
    },
    {
      title: "お支払い",
      text: "クレジットカード・銀行振込に対応",
    },
    {
      title: "返品",
      text: "商品到着後7日以内にご連絡ください",
    },
  ],
  className = "",
}: Props = {}) {
  const icons = [Truck, CreditCard, RotateCcw];
  return (
    <footer
      className={`w-full border-t border-neutral-200 bg-stone-50 text-stone-800 ${className}`}
    >
      <div className="border-b border-stone-200 px-6 py-8">
        <dl className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div key={service.title} className="flex gap-4">
                <Icon aria-hidden="true" className="mt-1 size-5 shrink-0" />
                <div>
                  <dt className="text-sm font-semibold">{service.title}</dt>
                  <dd className="mt-2 text-xs leading-6 text-stone-600">{service.text}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <FooterBrand href={brandHref}>{brand}</FooterBrand>
          <FooterGroups groups={groups} className="sm:grid-cols-3" />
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

const EcommerceFooterPreview = () => (
  <FooterPreviewFrame>
    <EcommerceFooter />
  </FooterPreviewFrame>
);

export { EcommerceFooter };
export { EcommerceFooterPreview as Example };
