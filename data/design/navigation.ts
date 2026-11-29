import { DesignCategory } from "@/data/categories";
import * as Tabs from "@/components/designs/tabs";
import * as Links from "@/components/designs/links";
import * as Tocs from "@/components/designs/tocs";
import * as Pagenations from "@/components/designs/pagenations";
import * as Steppers from "@/components/designs/steppers";
import { SOURCE_URL, type Design } from "@/data/design/types";

export const navigationDesigns: Design[] = [
  {
    id: "box-tab",
    category: DesignCategory.navigation,
    name: "ボックスタブ",
    githubUrl: `${SOURCE_URL}/tabs/box-tab.tsx`,
    preview: Tabs.BoxTab,
  },
  {
    id: "icon-tab",
    category: DesignCategory.navigation,
    name: "アイコンタブ",
    githubUrl: `${SOURCE_URL}/tabs/icon-tab.tsx`,
    preview: Tabs.IconTab,
  },
  {
    id: "pill-tab",
    category: DesignCategory.navigation,
    name: "ピルタブ",
    githubUrl: `${SOURCE_URL}/tabs/pill-tab.tsx`,
    preview: Tabs.PillTab,
  },
  {
    id: "underline-tab",
    category: DesignCategory.navigation,
    name: "下線タブ",
    githubUrl: `${SOURCE_URL}/tabs/underline-tab.tsx`,
    preview: Tabs.UnderlineTab,
  },
  {
    id: "arrow-link",
    category: DesignCategory.navigation,
    name: "矢印付きリンク",
    githubUrl: `${SOURCE_URL}/links/arrow-link.tsx`,
    preview: Links.ArrowLink,
  },
  {
    id: "button-link",
    category: DesignCategory.navigation,
    name: "ボタン型リンク",
    githubUrl: `${SOURCE_URL}/links/button-link.tsx`,
    preview: Links.ButtonLink,
  },
  {
    id: "external-link",
    category: DesignCategory.navigation,
    name: "外部リンク",
    githubUrl: `${SOURCE_URL}/links/external-link.tsx`,
    preview: Links.ExternalLink,
  },
  {
    id: "underline-link",
    category: DesignCategory.navigation,
    name: "下線リンク",
    githubUrl: `${SOURCE_URL}/links/underline-link.tsx`,
    preview: Links.UnderlineLink,
  },
  {
    id: "article-toc",
    category: DesignCategory.navigation,
    name: "記事目次",
    githubUrl: `${SOURCE_URL}/tocs/article-toc.tsx`,
    preview: Tocs.ArticleToc,
  },
  {
    id: "numbered-toc",
    category: DesignCategory.navigation,
    name: "番号付き目次",
    githubUrl: `${SOURCE_URL}/tocs/numbered-toc.tsx`,
    preview: Tocs.NumberedToc,
  },
  {
    id: "side-toc",
    category: DesignCategory.navigation,
    name: "サイド目次",
    githubUrl: `${SOURCE_URL}/tocs/side-toc.tsx`,
    preview: Tocs.SideToc,
  },
  {
    id: "ellipsis-pagenation",
    category: DesignCategory.navigation,
    name: "省略付きページネーション",
    githubUrl: `${SOURCE_URL}/pagenations/ellipsis-pagenation.tsx`,
    preview: Pagenations.EllipsisPagenation,
  },
  {
    id: "numbered-pagenation",
    category: DesignCategory.navigation,
    name: "番号付きページネーション",
    githubUrl: `${SOURCE_URL}/pagenations/numbered-pagenation.tsx`,
    preview: Pagenations.NumberedPagenation,
  },
  {
    id: "simple-arrow-pagenation",
    category: DesignCategory.navigation,
    name: "矢印ページネーション",
    githubUrl: `${SOURCE_URL}/pagenations/simple-arrow-pagenation.tsx`,
    preview: Pagenations.SimpleArrowPagenation,
  },
  {
    id: "summary-pagenation",
    category: DesignCategory.navigation,
    name: "件数表示付きページネーション",
    githubUrl: `${SOURCE_URL}/pagenations/summary-pagenation.tsx`,
    preview: Pagenations.SummaryPagenation,
  },
  {
    id: "check-stepper",
    category: DesignCategory.navigation,
    name: "チェックステッパー",
    githubUrl: `${SOURCE_URL}/steppers/check-stepper.tsx`,
    preview: Steppers.CheckStepper,
  },
  {
    id: "circle-stepper",
    category: DesignCategory.navigation,
    name: "円形ステッパー",
    githubUrl: `${SOURCE_URL}/steppers/circle-stepper.tsx`,
    preview: Steppers.CircleStepper,
  },
  {
    id: "numbered-stepper",
    category: DesignCategory.navigation,
    name: "番号付きステッパー",
    githubUrl: `${SOURCE_URL}/steppers/numbered-stepper.tsx`,
    preview: Steppers.NumberedStepper,
  },
  {
    id: "purchase-stepper",
    category: DesignCategory.navigation,
    name: "購入ステッパー",
    githubUrl: `${SOURCE_URL}/steppers/purchase-stepper.tsx`,
    preview: Steppers.PurchaseStepper,
  },
  {
    id: "vertical-stepper",
    category: DesignCategory.navigation,
    name: "縦型ステッパー",
    githubUrl: `${SOURCE_URL}/steppers/vertical-stepper.tsx`,
    preview: Steppers.VerticalStepper,
  },
];
