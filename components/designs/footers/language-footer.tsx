"use client";

import { type ReactNode, useId, useState } from "react";
import { Globe } from "lucide-react";

/**
 * 言語・地域選択フッター
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

type FooterLink = {
  label: string;
  href: string;
};

type FooterLocale = {
  value: string;
  label: string;
  lang: string;
  copyright: string;
};

type Props = {
  links?: readonly FooterLink[];
  className?: string;
  brand?: ReactNode;
  brandHref?: string;
  locales?: readonly FooterLocale[];
  defaultLocale?: string;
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

function LanguageSwitcher({
  locales,
  defaultLocale,
}: {
  locales: readonly FooterLocale[];
  defaultLocale?: string;
}) {
  const id = useId();
  const [value, setValue] = useState(defaultLocale ?? locales[0]?.value ?? "");
  const locale = locales.find((item) => item.value === value) ?? locales[0];
  if (!locale) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-5">
      <div className="flex items-center gap-3">
        <Globe aria-hidden="true" className="size-4" />
        <label htmlFor={id} className="sr-only">
          言語と地域
        </label>
        <select
          id={id}
          value={locale.value}
          onChange={(event) => setValue(event.target.value)}
          className="max-w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-800 focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          {locales.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
      <output lang={locale.lang} aria-live="polite" className="text-xs text-neutral-500">
        {locale.copyright}
      </output>
    </div>
  );
}

function LanguageFooter({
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
  locales = [
    {
      value: "ja-JP",
      label: "日本語 / 日本",
      lang: "ja",
      copyright: "© 2026 SDIBlog",
    },
    {
      value: "en-US",
      label: "English / United States",
      lang: "en",
      copyright: "© 2026 SDIBlog. All rights reserved.",
    },
    {
      value: "ko-KR",
      label: "한국어 / 대한민국",
      lang: "ko",
      copyright: "© 2026 SDIBlog. 모든 권리 보유.",
    },
  ],
  defaultLocale,
  className = "",
}: Props = {}) {
  return (
    <footer
      className={`w-full border-t border-neutral-200 bg-white px-6 py-10 text-neutral-700 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-6 border-b border-neutral-200 pb-8">
          <FooterBrand href={brandHref}>{brand}</FooterBrand>
          <FooterLinks links={links} />
        </div>
        <LanguageSwitcher locales={locales} defaultLocale={defaultLocale} />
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

const LanguageFooterPreview = () => (
  <FooterPreviewFrame>
    <LanguageFooter />
  </FooterPreviewFrame>
);

export { LanguageFooter };
export { LanguageFooterPreview as Example };
