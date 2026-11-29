"use client";

import { type ReactNode } from "react";

/**
 * イラスト付きフッター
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

function IllustrationFooter({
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
  className = "",
}: Props = {}) {
  return (
    <footer className={`w-full bg-emerald-50 px-6 py-10 text-emerald-950 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_16rem]">
          <div className="space-y-7">
            <FooterBrand href={brandHref}>{brand}</FooterBrand>
            <FooterLinks links={links} />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 280 150"
            className="mx-auto h-32 w-64 max-w-full fill-none stroke-emerald-800 stroke-[1.5]"
          >
            <circle cx="226" cy="33" r="15" className="fill-emerald-100 stroke-none" />
            <path d="M10 133H270M30 133V62L78 28L126 62V133M26 62L78 22L130 62M65 133V94H91V133M46 72H62V86H46ZM95 72H111V86H95ZM174 133V68M174 104C147 100 139 77 143 59C166 61 178 77 174 104ZM174 89C195 89 208 69 205 48C183 51 171 66 174 89ZM234 133V96M234 118C219 114 213 101 216 90C232 91 239 101 234 118ZM234 110C251 109 257 96 255 85C241 87 232 96 234 110Z" />
          </svg>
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

const IllustrationFooterPreview = () => (
  <FooterPreviewFrame>
    <IllustrationFooter />
  </FooterPreviewFrame>
);

export { IllustrationFooter };
export { IllustrationFooterPreview as Example };
