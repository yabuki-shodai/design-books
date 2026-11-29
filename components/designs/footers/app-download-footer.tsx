"use client";

import { type ReactNode } from "react";
import { Smartphone, Download } from "lucide-react";

/**
 * アプリダウンロードフッター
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
  stores?: readonly FooterLink[];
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

function AppDownloadFooter({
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
  stores = [
    {
      label: "App Store",
      href: "https://apps.apple.com/jp/",
    },
    {
      label: "Google Play",
      href: "https://play.google.com/store",
    },
  ],
  className = "",
}: Props = {}) {
  return (
    <footer className={`w-full bg-slate-950 px-6 py-12 text-slate-100 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-10">
          <div className="space-y-6">
            <FooterBrand href={brandHref}>{brand}</FooterBrand>
            <FooterLinks links={links} />
          </div>
          <nav aria-label="アプリのダウンロード">
            <ul className="flex flex-wrap gap-3">
              {stores.map((store, index) => {
                const Icon = index === 0 ? Smartphone : Download;
                return (
                  <li key={store.label}>
                    <a
                      href={store.href}
                      className={`inline-flex min-h-14 items-center gap-3 rounded-lg border border-slate-600 px-5 py-3 text-sm font-medium ${footerLinkClass}`}
                    >
                      <Icon aria-hidden="true" className="size-6" />
                      {store.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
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

const AppDownloadFooterPreview = () => (
  <FooterPreviewFrame>
    <AppDownloadFooter />
  </FooterPreviewFrame>
);

export { AppDownloadFooter };
export { AppDownloadFooterPreview as Example };
