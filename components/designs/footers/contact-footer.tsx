import { Phone, Mail } from "lucide-react";
import type { ReactNode } from "react";

type FooterLink = { label: string; href: string };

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

type Props = {
  brand?: ReactNode;
  brandHref?: string;
  links?: readonly FooterLink[];
  copyright?: string;
  className?: string;
  phone?: string;
  email?: string;
  hours?: string;
};

export function ContactFooter({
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
  phone = "03-1234-5678",
  email = "support@example.com",
  hours = "受付時間：平日 10:00〜18:00",
  className = "",
}: Props = {}) {
  return (
    <footer className={`w-full bg-sky-50 px-6 py-12 text-slate-800 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2">
          <FooterBrand href={brandHref}>{brand}</FooterBrand>
          <address className="space-y-4 not-italic">
            <a
              href={`tel:${phone.replace(/[^+\d]/g, "")}`}
              className={`inline-flex items-center gap-3 text-2xl font-semibold tabular-nums ${footerLinkClass}`}
            >
              <Phone aria-hidden="true" className="size-5" />
              {phone}
            </a>
            <p className="text-xs text-slate-500">{hours}</p>
            <a
              href={`mailto:${email}`}
              className={`inline-flex items-center gap-3 text-sm ${footerLinkClass}`}
            >
              <Mail aria-hidden="true" className="size-4" />
              {email}
            </a>
          </address>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-5 border-t border-sky-200 pt-6">
          <FooterLinks links={links} />
          <small className="text-xs text-slate-500">{copyright}</small>
        </div>
      </div>
    </footer>
  );
}
