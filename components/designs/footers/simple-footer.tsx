type FooterLink = { label: string; href: string };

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

const footerLinkClass =
  "rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

type Props = {
  links?: readonly FooterLink[];
  copyright?: string;
  className?: string;
};

export function SimpleFooter({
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
    <footer className={`w-full bg-white px-6 py-8 text-neutral-600 ${className}`}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <small className="text-xs">{copyright}</small>
        <FooterLinks links={links} />
      </div>
    </footer>
  );
}
