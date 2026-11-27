"use client";

import { useId, useState, type FormEvent } from "react";
import type { ReactNode } from "react";

type FooterLink = { label: string; href: string };

function NewsletterSignup() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    const errorMessage = !value
      ? "メールアドレスを入力してください。"
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? ""
        : "メールアドレスの形式を確認してください。";
    setError(errorMessage);
    setConfirmed(!errorMessage);
    if (errorMessage)
      (event.currentTarget.elements.namedItem("email") as HTMLInputElement)?.focus();
  }
  return (
    <form noValidate onSubmit={submit} className="w-full max-w-md">
      <label htmlFor={id} className="mb-3 block text-sm font-medium">
        ニュースレター
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError("");
            setConfirmed(false);
          }}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          placeholder="メールアドレス"
          className="min-w-0 flex-1 rounded-md border border-neutral-300 bg-white px-3 py-3 text-sm text-neutral-900 outline-none focus:border-blue-600 aria-invalid:border-red-600"
        />
        <button
          type="submit"
          className="rounded-md bg-neutral-900 px-5 py-3 text-sm font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          登録する
        </button>
      </div>
      <div role="status" className="mt-2 text-sm">
        {error ? (
          <p id={`${id}-error`} className="text-red-700">
            {error}
          </p>
        ) : confirmed ? (
          <p className="text-emerald-700">メールアドレスを確認しました。</p>
        ) : null}
      </div>
    </form>
  );
}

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

const footerLinkClass =
  "rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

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

type Props = {
  brand?: ReactNode;
  brandHref?: string;
  links?: readonly FooterLink[];
  copyright?: string;
  className?: string;
};

export function NewsletterFooter({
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
    <footer
      className={`w-full border-t border-neutral-200 bg-white px-6 py-12 text-neutral-800 ${className}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <FooterBrand href={brandHref}>{brand}</FooterBrand>
            <FooterLinks links={links} />
          </div>
          <NewsletterSignup />
        </div>
        <FooterBottom copyright={copyright} />
      </div>
    </footer>
  );
}
