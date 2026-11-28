type FooterLink = { label: string; href: string };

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

type Props = {
  links?: readonly FooterLink[];
  copyright?: string;
  className?: string;
  brandHref?: string;
  brandText?: string;
};

export function LargeLogoFooter({
  brandText = "SDIBlog",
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
      className={`w-full overflow-hidden bg-neutral-950 px-6 py-10 text-neutral-100 ${className}`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <FooterLinks links={links} />
          <small className="text-xs text-neutral-400">{copyright}</small>
        </div>
        <a
          href={brandHref}
          className={`mt-10 block break-words text-[clamp(3rem,14vw,11rem)] leading-none font-semibold tracking-[-0.07em] ${footerLinkClass}`}
        >
          {brandText}
        </a>
      </div>
    </footer>
  );
}
