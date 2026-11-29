import { Example as BoxTabExample } from "@/components/designs/tabs/box-tab";
import { Example as IconTabExample } from "@/components/designs/tabs/icon-tab";
import { Example as PillTabExample } from "@/components/designs/tabs/pill-tab";
import { Example as UnderlineTabExample } from "@/components/designs/tabs/underline-tab";
import { Example as ArrowLinkExample } from "@/components/designs/links/arrow-link";
import { Example as ButtonLinkExample } from "@/components/designs/links/button-link";
import { Example as ExternalLinkExample } from "@/components/designs/links/external-link";
import { Example as UnderlineLinkExample } from "@/components/designs/links/underline-link";
import { Example as ArticleTocExample } from "@/components/designs/tocs/article-toc";
import { Example as NumberedTocExample } from "@/components/designs/tocs/numbered-toc";
import { Example as SideTocExample } from "@/components/designs/tocs/side-toc";
import { Example as EllipsisPagenationExample } from "@/components/designs/pagenations/ellipsis-pagenation";
import { Example as NumberedPagenationExample } from "@/components/designs/pagenations/numbered-pagenation";
import { Example as SimpleArrowPagenationExample } from "@/components/designs/pagenations/simple-arrow-pagenation";
import { Example as SummaryPagenationExample } from "@/components/designs/pagenations/summary-pagenation";
import { Example as CheckStepperExample } from "@/components/designs/steppers/check-stepper";
import { Example as CircleStepperExample } from "@/components/designs/steppers/circle-stepper";
import { Example as NumberedStepperExample } from "@/components/designs/steppers/numbered-stepper";
import { Example as PurchaseStepperExample } from "@/components/designs/steppers/purchase-stepper";
import { Example as VerticalStepperExample } from "@/components/designs/steppers/vertical-stepper";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const navigationDesigns: Design[] = [
  {
    id: "box-tab",
    category: DesignCategory.navigation,
    name: "ボックスタブ",
    githubUrl: `${SOURCE_URL}/tabs/box-tab.tsx`,
    preview: BoxTabExample,
  },
  {
    id: "icon-tab",
    category: DesignCategory.navigation,
    name: "アイコンタブ",
    githubUrl: `${SOURCE_URL}/tabs/icon-tab.tsx`,
    preview: IconTabExample,
  },
  {
    id: "pill-tab",
    category: DesignCategory.navigation,
    name: "ピルタブ",
    githubUrl: `${SOURCE_URL}/tabs/pill-tab.tsx`,
    preview: PillTabExample,
  },
  {
    id: "underline-tab",
    category: DesignCategory.navigation,
    name: "下線タブ",
    githubUrl: `${SOURCE_URL}/tabs/underline-tab.tsx`,
    preview: UnderlineTabExample,
  },
  {
    id: "arrow-link",
    category: DesignCategory.navigation,
    name: "矢印付きリンク",
    githubUrl: `${SOURCE_URL}/links/arrow-link.tsx`,
    preview: ArrowLinkExample,
  },
  {
    id: "button-link",
    category: DesignCategory.navigation,
    name: "ボタン型リンク",
    githubUrl: `${SOURCE_URL}/links/button-link.tsx`,
    preview: ButtonLinkExample,
  },
  {
    id: "external-link",
    category: DesignCategory.navigation,
    name: "外部リンク",
    githubUrl: `${SOURCE_URL}/links/external-link.tsx`,
    preview: ExternalLinkExample,
  },
  {
    id: "underline-link",
    category: DesignCategory.navigation,
    name: "下線リンク",
    githubUrl: `${SOURCE_URL}/links/underline-link.tsx`,
    preview: UnderlineLinkExample,
  },
  {
    id: "article-toc",
    category: DesignCategory.navigation,
    name: "記事目次",
    githubUrl: `${SOURCE_URL}/tocs/article-toc.tsx`,
    preview: ArticleTocExample,
  },
  {
    id: "numbered-toc",
    category: DesignCategory.navigation,
    name: "番号付き目次",
    githubUrl: `${SOURCE_URL}/tocs/numbered-toc.tsx`,
    preview: NumberedTocExample,
  },
  {
    id: "side-toc",
    category: DesignCategory.navigation,
    name: "サイド目次",
    githubUrl: `${SOURCE_URL}/tocs/side-toc.tsx`,
    preview: SideTocExample,
  },
  {
    id: "ellipsis-pagenation",
    category: DesignCategory.navigation,
    name: "省略付きページネーション",
    githubUrl: `${SOURCE_URL}/pagenations/ellipsis-pagenation.tsx`,
    preview: EllipsisPagenationExample,
  },
  {
    id: "numbered-pagenation",
    category: DesignCategory.navigation,
    name: "番号付きページネーション",
    githubUrl: `${SOURCE_URL}/pagenations/numbered-pagenation.tsx`,
    preview: NumberedPagenationExample,
  },
  {
    id: "simple-arrow-pagenation",
    category: DesignCategory.navigation,
    name: "矢印ページネーション",
    githubUrl: `${SOURCE_URL}/pagenations/simple-arrow-pagenation.tsx`,
    preview: SimpleArrowPagenationExample,
  },
  {
    id: "summary-pagenation",
    category: DesignCategory.navigation,
    name: "件数表示付きページネーション",
    githubUrl: `${SOURCE_URL}/pagenations/summary-pagenation.tsx`,
    preview: SummaryPagenationExample,
  },
  {
    id: "check-stepper",
    category: DesignCategory.navigation,
    name: "チェックステッパー",
    githubUrl: `${SOURCE_URL}/steppers/check-stepper.tsx`,
    preview: CheckStepperExample,
  },
  {
    id: "circle-stepper",
    category: DesignCategory.navigation,
    name: "円形ステッパー",
    githubUrl: `${SOURCE_URL}/steppers/circle-stepper.tsx`,
    preview: CircleStepperExample,
  },
  {
    id: "numbered-stepper",
    category: DesignCategory.navigation,
    name: "番号付きステッパー",
    githubUrl: `${SOURCE_URL}/steppers/numbered-stepper.tsx`,
    preview: NumberedStepperExample,
  },
  {
    id: "purchase-stepper",
    category: DesignCategory.navigation,
    name: "購入ステッパー",
    githubUrl: `${SOURCE_URL}/steppers/purchase-stepper.tsx`,
    preview: PurchaseStepperExample,
  },
  {
    id: "vertical-stepper",
    category: DesignCategory.navigation,
    name: "縦型ステッパー",
    githubUrl: `${SOURCE_URL}/steppers/vertical-stepper.tsx`,
    preview: VerticalStepperExample,
  },
];
