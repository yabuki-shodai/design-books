import { CenteredFooter } from "../designs/footers";

export const Footer = () => {
  return (
    <CenteredFooter
      brand="デザイン帳"
      links={[
        { label: "開発者サイト", href: "https://sdi-blog.com" },
        { label: "このサイトについて", href: "/about" },
      ]}
      copyright="© 2026 デザイン帳. All rights reserved."
    />
  );
};
