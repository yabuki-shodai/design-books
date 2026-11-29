"use client";

import { type ReactNode } from "react";

/**
 * 飲食店フッター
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
  address?: string;
  phone?: string;
  hours?: readonly {
    label: string;
    value: string;
  }[];
  mapHref?: string;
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

function RestaurantFooter({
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
  address = "東京都台東区谷中3-3-3",
  phone = "03-1234-5678",
  hours = [
    {
      label: "月〜金",
      value: "10:00〜18:00",
    },
    {
      label: "土・日",
      value: "9:00〜19:00",
    },
    {
      label: "定休日",
      value: "水曜日",
    },
  ],
  mapHref = "https://maps.google.com/?q=東京都台東区谷中",
  className = "",
}: Props = {}) {
  return (
    <footer className={`w-full bg-[#f3f0e9] px-6 py-12 text-stone-800 ${className}`}>
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-5">
            <FooterBrand href={brandHref}>{brand}</FooterBrand>
            <address className="space-y-2 text-sm leading-7 not-italic">
              <p>{address}</p>
              <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className={footerLinkClass}>
                {phone}
              </a>
            </address>
            <a
              href={mapHref}
              className={`inline-block border-b border-stone-500 pb-1 text-sm ${footerLinkClass}`}
            >
              地図を見る
            </a>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold">営業時間</h3>
            <dl className="divide-y divide-stone-300">
              {hours.map((hour) => (
                <div key={hour.label} className="flex justify-between gap-6 py-3 text-sm">
                  <dt>{hour.label}</dt>
                  <dd>{hour.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-5 border-t border-stone-300 pt-6">
          <FooterLinks links={links} />
          <small className="text-xs">{copyright}</small>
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

const RestaurantFooterPreview = () => (
  <FooterPreviewFrame>
    <RestaurantFooter />
  </FooterPreviewFrame>
);

export { RestaurantFooter };
export { RestaurantFooterPreview as Example };
