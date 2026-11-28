import { CenteredFooter } from "../designs/footers";

export const Footer = () => {
  return (
    <CenteredFooter
      brand="SDIBlog"
      links={[
        { label: "開発者サイト", href: "https://sdi-blog.com" },
        { label: "このサイトについて", href: "/about" },
      ]}
      copyright="© 2024 デザイン帳. All rights reserved."
    />
  );
};
