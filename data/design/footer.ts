import { Example as Footer1Example } from "@/components/designs/footers/two-row-footer";
import { Example as Footer2Example } from "@/components/designs/footers/dark-footer";
import { Example as Footer3Example } from "@/components/designs/footers/corporate-footer";
import { Example as SimpleFooterExample } from "@/components/designs/footers/simple-footer";
import { Example as CenteredFooterExample } from "@/components/designs/footers/centered-footer";
import { Example as SplitFooterExample } from "@/components/designs/footers/split-footer";
import { Example as BorderedFooterExample } from "@/components/designs/footers/bordered-footer";
import { Example as ThreeColumnFooterExample } from "@/components/designs/footers/three-column-footer";
import { Example as FourColumnFooterExample } from "@/components/designs/footers/four-column-footer";
import { Example as MegaFooterExample } from "@/components/designs/footers/mega-footer";
import { Example as SocialFooterExample } from "@/components/designs/footers/social-footer";
import { Example as NewsletterFooterExample } from "@/components/designs/footers/newsletter-footer";
import { Example as CtaFooterExample } from "@/components/designs/footers/cta-footer";
import { Example as EcommerceFooterExample } from "@/components/designs/footers/ecommerce-footer";
import { Example as SaasFooterExample } from "@/components/designs/footers/saas-footer";
import { Example as PortfolioFooterExample } from "@/components/designs/footers/portfolio-footer";
import { Example as BlogFooterExample } from "@/components/designs/footers/blog-footer";
import { Example as MediaFooterExample } from "@/components/designs/footers/media-footer";
import { Example as RestaurantFooterExample } from "@/components/designs/footers/restaurant-footer";
import { Example as ContactFooterExample } from "@/components/designs/footers/contact-footer";
import { Example as AppDownloadFooterExample } from "@/components/designs/footers/app-download-footer";
import { Example as DocumentationFooterExample } from "@/components/designs/footers/documentation-footer";
import { Example as LegalFooterExample } from "@/components/designs/footers/legal-footer";
import { Example as LanguageFooterExample } from "@/components/designs/footers/language-footer";
import { Example as AccordionFooterExample } from "@/components/designs/footers/accordion-footer";
import { Example as GradientFooterExample } from "@/components/designs/footers/gradient-footer";
import { Example as WaveFooterExample } from "@/components/designs/footers/wave-footer";
import { Example as LargeLogoFooterExample } from "@/components/designs/footers/large-logo-footer";
import { Example as IllustrationFooterExample } from "@/components/designs/footers/illustration-footer";
import { Example as FloatingFooterExample } from "@/components/designs/footers/floating-footer";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const footerDesigns: Design[] = [
  {
    id: "footer-1",
    category: DesignCategory.footer,
    name: "上下2段フッター",
    githubUrl: `${SOURCE_URL}/footers/two-row-footer.tsx`,
    preview: Footer1Example,
    fullWidth: true,
  },
  {
    id: "footer-2",
    category: DesignCategory.footer,
    name: "ダークフッター",
    githubUrl: `${SOURCE_URL}/footers/dark-footer.tsx`,
    preview: Footer2Example,
    fullWidth: true,
  },
  {
    id: "footer-3",
    category: DesignCategory.footer,
    name: "コーポレートフッター",
    githubUrl: `${SOURCE_URL}/footers/corporate-footer.tsx`,
    preview: Footer3Example,
    fullWidth: true,
  },
  {
    id: "simple-footer",
    category: DesignCategory.footer,
    name: "シンプルフッター",
    githubUrl: `${SOURCE_URL}/footers/simple-footer.tsx`,
    preview: SimpleFooterExample,
    fullWidth: true,
  },
  {
    id: "centered-footer",
    category: DesignCategory.footer,
    name: "中央配置フッター",
    githubUrl: `${SOURCE_URL}/footers/centered-footer.tsx`,
    preview: CenteredFooterExample,
    fullWidth: true,
  },
  {
    id: "split-footer",
    category: DesignCategory.footer,
    name: "左右分割フッター",
    githubUrl: `${SOURCE_URL}/footers/split-footer.tsx`,
    preview: SplitFooterExample,
    fullWidth: true,
  },
  {
    id: "bordered-footer",
    category: DesignCategory.footer,
    name: "境界線付きフッター",
    githubUrl: `${SOURCE_URL}/footers/bordered-footer.tsx`,
    preview: BorderedFooterExample,
    fullWidth: true,
  },
  {
    id: "three-column-footer",
    category: DesignCategory.footer,
    name: "3カラムフッター",
    githubUrl: `${SOURCE_URL}/footers/three-column-footer.tsx`,
    preview: ThreeColumnFooterExample,
    fullWidth: true,
  },
  {
    id: "four-column-footer",
    category: DesignCategory.footer,
    name: "4カラムフッター",
    githubUrl: `${SOURCE_URL}/footers/four-column-footer.tsx`,
    preview: FourColumnFooterExample,
    fullWidth: true,
  },
  {
    id: "mega-footer",
    category: DesignCategory.footer,
    name: "メガフッター",
    githubUrl: `${SOURCE_URL}/footers/mega-footer.tsx`,
    preview: MegaFooterExample,
    fullWidth: true,
  },
  {
    id: "social-footer",
    category: DesignCategory.footer,
    name: "SNS付きフッター",
    githubUrl: `${SOURCE_URL}/footers/social-footer.tsx`,
    preview: SocialFooterExample,
    fullWidth: true,
  },
  {
    id: "newsletter-footer",
    category: DesignCategory.footer,
    name: "ニュースレターフッター",
    githubUrl: `${SOURCE_URL}/footers/newsletter-footer.tsx`,
    preview: NewsletterFooterExample,
    fullWidth: true,
  },
  {
    id: "cta-footer",
    category: DesignCategory.footer,
    name: "CTAフッター",
    githubUrl: `${SOURCE_URL}/footers/cta-footer.tsx`,
    preview: CtaFooterExample,
    fullWidth: true,
  },
  {
    id: "ecommerce-footer",
    category: DesignCategory.footer,
    name: "ECサイトフッター",
    githubUrl: `${SOURCE_URL}/footers/ecommerce-footer.tsx`,
    preview: EcommerceFooterExample,
    fullWidth: true,
  },
  {
    id: "saas-footer",
    category: DesignCategory.footer,
    name: "SaaSフッター",
    githubUrl: `${SOURCE_URL}/footers/saas-footer.tsx`,
    preview: SaasFooterExample,
    fullWidth: true,
  },
  {
    id: "portfolio-footer",
    category: DesignCategory.footer,
    name: "ポートフォリオフッター",
    githubUrl: `${SOURCE_URL}/footers/portfolio-footer.tsx`,
    preview: PortfolioFooterExample,
    fullWidth: true,
  },
  {
    id: "blog-footer",
    category: DesignCategory.footer,
    name: "ブログフッター",
    githubUrl: `${SOURCE_URL}/footers/blog-footer.tsx`,
    preview: BlogFooterExample,
    fullWidth: true,
  },
  {
    id: "media-footer",
    category: DesignCategory.footer,
    name: "メディアフッター",
    githubUrl: `${SOURCE_URL}/footers/media-footer.tsx`,
    preview: MediaFooterExample,
    fullWidth: true,
  },
  {
    id: "restaurant-footer",
    category: DesignCategory.footer,
    name: "飲食店フッター",
    githubUrl: `${SOURCE_URL}/footers/restaurant-footer.tsx`,
    preview: RestaurantFooterExample,
    fullWidth: true,
  },
  {
    id: "contact-footer",
    category: DesignCategory.footer,
    name: "連絡先フッター",
    githubUrl: `${SOURCE_URL}/footers/contact-footer.tsx`,
    preview: ContactFooterExample,
    fullWidth: true,
  },
  {
    id: "app-download-footer",
    category: DesignCategory.footer,
    name: "アプリダウンロードフッター",
    githubUrl: `${SOURCE_URL}/footers/app-download-footer.tsx`,
    preview: AppDownloadFooterExample,
    fullWidth: true,
  },
  {
    id: "documentation-footer",
    category: DesignCategory.footer,
    name: "ドキュメントフッター",
    githubUrl: `${SOURCE_URL}/footers/documentation-footer.tsx`,
    preview: DocumentationFooterExample,
    fullWidth: true,
  },
  {
    id: "legal-footer",
    category: DesignCategory.footer,
    name: "法的情報フッター",
    githubUrl: `${SOURCE_URL}/footers/legal-footer.tsx`,
    preview: LegalFooterExample,
    fullWidth: true,
  },
  {
    id: "language-footer",
    category: DesignCategory.footer,
    name: "言語・地域選択フッター",
    githubUrl: `${SOURCE_URL}/footers/language-footer.tsx`,
    preview: LanguageFooterExample,
    fullWidth: true,
  },
  {
    id: "accordion-footer",
    category: DesignCategory.footer,
    name: "アコーディオンフッター",
    githubUrl: `${SOURCE_URL}/footers/accordion-footer.tsx`,
    preview: AccordionFooterExample,
    fullWidth: true,
  },
  {
    id: "gradient-footer",
    category: DesignCategory.footer,
    name: "グラデーションフッター",
    githubUrl: `${SOURCE_URL}/footers/gradient-footer.tsx`,
    preview: GradientFooterExample,
    fullWidth: true,
  },
  {
    id: "wave-footer",
    category: DesignCategory.footer,
    name: "波形フッター",
    githubUrl: `${SOURCE_URL}/footers/wave-footer.tsx`,
    preview: WaveFooterExample,
    fullWidth: true,
  },
  {
    id: "large-logo-footer",
    category: DesignCategory.footer,
    name: "大きなロゴのフッター",
    githubUrl: `${SOURCE_URL}/footers/large-logo-footer.tsx`,
    preview: LargeLogoFooterExample,
    fullWidth: true,
  },
  {
    id: "illustration-footer",
    category: DesignCategory.footer,
    name: "イラスト付きフッター",
    githubUrl: `${SOURCE_URL}/footers/illustration-footer.tsx`,
    preview: IllustrationFooterExample,
    fullWidth: true,
  },
  {
    id: "floating-footer",
    category: DesignCategory.footer,
    name: "フローティングフッター",
    githubUrl: `${SOURCE_URL}/footers/floating-footer.tsx`,
    preview: FloatingFooterExample,
    fullWidth: true,
  },
];
