"use client";

import { type ReactNode } from "react";

/**
 * 法的情報フッター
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
  disclosures?: readonly {
    label: string;
    value: string;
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

function LegalFooter({
  brand = "SDIBlog",
  brandHref = "/",
  links = [
    {
      label: "お問い合わせ",
      href: "/categories/form",
    },
    {
      label: "プライバシーポリシー",
      href: "/categories/typography",
    },
    {
      label: "利用規約",
      href: "/categories/typography",
    },
    {
      label: "特定商取引法に基づく表記",
      href: "/categories/table",
    },
  ],
  copyright = "© 2026 SDIBlog",
  disclosures = [
    {
      label: "運営事業者",
      value: "SDIBlog",
    },
    {
      label: "所在地",
      value: "東京都千代田区丸の内1-1-1",
    },
    {
      label: "お問い合わせ",
      value: "support@example.com",
    },
  ],
  className = "",
}: Props = {}) {
  return (
    <footer
      className={`w-full border-t border-neutral-300 bg-neutral-50 px-6 py-8 text-neutral-600 ${className}`}
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <FooterBrand href={brandHref}>{brand}</FooterBrand>
          <FooterLinks links={links} label="利用規約・法的情報" />
        </div>
        <dl className="grid gap-4 border-y border-neutral-200 py-5 text-xs leading-6 md:grid-cols-3">
          {disclosures.map((item) => (
            <div key={item.label}>
              <dt className="font-medium text-neutral-800">{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
        <small className="text-xs">{copyright}</small>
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

const LegalFooterPreview = () => (
  <FooterPreviewFrame>
    <LegalFooter />
  </FooterPreviewFrame>
);

export { LegalFooter };
export { LegalFooterPreview as Example };
