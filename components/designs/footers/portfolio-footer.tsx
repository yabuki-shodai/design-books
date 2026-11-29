"use client";

import { type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * ポートフォリオフッター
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
  role?: string;
  socialLinks?: readonly FooterLink[];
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

function PortfolioFooter({
  brand = "yabuki shodai",
  brandHref = "/",
  role = "UIデザイナー・フロントエンドエンジニア",
  socialLinks = [
    {
      label: "GitHub",
      href: "https://github.com",
    },
    {
      label: "制作実績",
      href: "/categories/card",
    },
    {
      label: "ブログ",
      href: "/categories/list",
    },
    {
      label: "メール",
      href: "mailto:hanako@example.com",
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
  copyright = "© 2026 yabuki shodai",
  className = "",
}: Props = {}) {
  return (
    <footer className={`w-full bg-neutral-950 px-6 py-14 text-neutral-100 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-white/20 pb-10 md:grid-cols-2">
          <div className="space-y-3">
            <FooterBrand href={brandHref}>{brand}</FooterBrand>
            <p className="text-sm text-neutral-400">{role}</p>
          </div>
          <nav aria-label="プロフィールの外部リンク">
            <ul className="grid gap-4 sm:grid-cols-2">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`inline-flex items-center gap-3 text-lg ${footerLinkClass}`}
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-6 flex flex-wrap justify-between gap-5">
          <FooterLinks links={links} />
          <small className="text-xs text-neutral-400">{copyright}</small>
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

const PortfolioFooterPreview = () => (
  <FooterPreviewFrame>
    <PortfolioFooter />
  </FooterPreviewFrame>
);

export { PortfolioFooter };
export { PortfolioFooterPreview as Example };
