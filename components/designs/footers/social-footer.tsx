"use client";

import { Globe, Mail, Rss, type LucideIcon } from "lucide-react";
import { type ReactNode } from "react";

/**
 * SNS付きフッター
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type FooterLink = {
  label: string;
  href: string;
};

type FooterSocial = FooterLink & {
  icon: LucideIcon;
};

type Props = {
  brand?: ReactNode;
  brandHref?: string;
  links?: readonly FooterLink[];
  copyright?: string;
  className?: string;
  socials?: readonly FooterSocial[];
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

function FooterSocials({ socials }: { socials: readonly FooterSocial[] }) {
  return (
    <nav aria-label="ソーシャルリンク">
      <ul className="flex flex-wrap items-center gap-3">
        {socials.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              className={`inline-flex size-10 items-center justify-center rounded-full border border-current/20 ${footerLinkClass}`}
            >
              <Icon aria-hidden="true" className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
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

function SocialFooter({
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
  socials = [
    { label: "公式サイト", href: "/", icon: Globe },
    { label: "メール", href: "mailto:hello@example.com", icon: Mail },
    { label: "RSS", href: "/categories/list", icon: Rss },
  ],
  copyright = "© 2026 SDIBlog",
  className = "",
}: Props = {}) {
  return (
    <footer className={`w-full bg-neutral-50 px-6 py-10 text-neutral-700 ${className}`}>
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <FooterBrand href={brandHref}>{brand}</FooterBrand>
          <FooterSocials socials={socials} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <FooterLinks links={links} />
          <small className="text-xs text-neutral-500">{copyright}</small>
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

const SocialFooterPreview = () => (
  <FooterPreviewFrame>
    <SocialFooter />
  </FooterPreviewFrame>
);

export { SocialFooter };
export { SocialFooterPreview as Example };
