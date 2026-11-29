import { Example as FaqAccordionExample } from "@/components/designs/accordions/faq-accordion";
import { Example as MenuAccordionExample } from "@/components/designs/accordions/menu-accordion";
import { Example as ProductDetailAccordionExample } from "@/components/designs/accordions/product-detail-accordion";
import { Example as SingleOpenAccordionExample } from "@/components/designs/accordions/single-open-accordion";
import { Example as SimpleAccordionExample } from "@/components/designs/accordions/simple-accordion";
import { Example as BorderedAccordionExample } from "@/components/designs/accordions/bordered-accordion";
import { Example as CardAccordionExample } from "@/components/designs/accordions/card-accordion";
import { Example as BorderlessAccordionExample } from "@/components/designs/accordions/borderless-accordion";
import { Example as PlusMinusAccordionExample } from "@/components/designs/accordions/plus-minus-accordion";
import { Example as ChevronAccordionExample } from "@/components/designs/accordions/chevron-accordion";
import { Example as FilledAccordionExample } from "@/components/designs/accordions/filled-accordion";
import { Example as RoundedAccordionExample } from "@/components/designs/accordions/rounded-accordion";
import { Example as MultipleAccordionExample } from "@/components/designs/accordions/multiple-accordion";
import { Example as NestedAccordionExample } from "@/components/designs/accordions/nested-accordion";
import { Example as IconAccordionExample } from "@/components/designs/accordions/icon-accordion";
import { Example as StatusAccordionExample } from "@/components/designs/accordions/status-accordion";
import { Example as NumberedAccordionExample } from "@/components/designs/accordions/numbered-accordion";
import { Example as ThumbnailAccordionExample } from "@/components/designs/accordions/thumbnail-accordion";
import { Example as SettingsAccordionExample } from "@/components/designs/accordions/settings-accordion";
import { Example as FilterAccordionExample } from "@/components/designs/accordions/filter-accordion";
import { Example as ProductAccordionExample } from "@/components/designs/accordions/product-accordion";
import { Example as DocumentationAccordionExample } from "@/components/designs/accordions/documentation-accordion";
import { Example as CurriculumAccordionExample } from "@/components/designs/accordions/curriculum-accordion";
import { Example as FormAccordionExample } from "@/components/designs/accordions/form-accordion";
import { Example as OrderAccordionExample } from "@/components/designs/accordions/order-accordion";
import { Example as CommentAccordionExample } from "@/components/designs/accordions/comment-accordion";
import { Example as ChangelogAccordionExample } from "@/components/designs/accordions/changelog-accordion";
import { Example as TimelineAccordionExample } from "@/components/designs/accordions/timeline-accordion";
import { Example as HorizontalAccordionExample } from "@/components/designs/accordions/horizontal-accordion";
import { Example as ImageAccordionExample } from "@/components/designs/accordions/image-accordion";
import { Example as TimelineCardAccordionExample } from "@/components/designs/accordions/timeline-card-accordion";
import { Example as GradientAccordionExample } from "@/components/designs/accordions/gradient-accordion";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const accordionDesigns: Design[] = [
  {
    id: "faq-accordion",
    category: DesignCategory.accordion,
    name: "FAQアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/faq-accordion.tsx`,
    preview: FaqAccordionExample,
  },
  {
    id: "menu-accordion",
    category: DesignCategory.accordion,
    name: "メニューアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/menu-accordion.tsx`,
    preview: MenuAccordionExample,
  },
  {
    id: "product-detail-accordion",
    category: DesignCategory.accordion,
    name: "商品詳細アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/product-detail-accordion.tsx`,
    preview: ProductDetailAccordionExample,
  },
  {
    id: "single-open-accordion",
    category: DesignCategory.accordion,
    name: "単一展開アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/single-open-accordion.tsx`,
    preview: SingleOpenAccordionExample,
  },
  {
    id: "simple-accordion",
    category: DesignCategory.accordion,
    name: "基本アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/simple-accordion.tsx`,
    preview: SimpleAccordionExample,
    fullWidth: true,
  },
  {
    id: "bordered-accordion",
    category: DesignCategory.accordion,
    name: "罫線付きアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/bordered-accordion.tsx`,
    preview: BorderedAccordionExample,
    fullWidth: true,
  },
  {
    id: "card-accordion",
    category: DesignCategory.accordion,
    name: "カード型アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/card-accordion.tsx`,
    preview: CardAccordionExample,
    fullWidth: true,
  },
  {
    id: "borderless-accordion",
    category: DesignCategory.accordion,
    name: "罫線なしアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/borderless-accordion.tsx`,
    preview: BorderlessAccordionExample,
    fullWidth: true,
  },
  {
    id: "plus-minus-accordion",
    category: DesignCategory.accordion,
    name: "プラス・マイナスアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/plus-minus-accordion.tsx`,
    preview: PlusMinusAccordionExample,
    fullWidth: true,
  },
  {
    id: "chevron-accordion",
    category: DesignCategory.accordion,
    name: "矢印アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/chevron-accordion.tsx`,
    preview: ChevronAccordionExample,
    fullWidth: true,
  },
  {
    id: "filled-accordion",
    category: DesignCategory.accordion,
    name: "背景付きアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/filled-accordion.tsx`,
    preview: FilledAccordionExample,
    fullWidth: true,
  },
  {
    id: "rounded-accordion",
    category: DesignCategory.accordion,
    name: "角丸アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/rounded-accordion.tsx`,
    preview: RoundedAccordionExample,
    fullWidth: true,
  },
  {
    id: "multiple-accordion",
    category: DesignCategory.accordion,
    name: "複数展開アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/multiple-accordion.tsx`,
    preview: MultipleAccordionExample,
    fullWidth: true,
  },
  {
    id: "nested-accordion",
    category: DesignCategory.accordion,
    name: "入れ子アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/nested-accordion.tsx`,
    preview: NestedAccordionExample,
    fullWidth: true,
  },
  {
    id: "icon-accordion",
    category: DesignCategory.accordion,
    name: "アイコン付きアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/icon-accordion.tsx`,
    preview: IconAccordionExample,
    fullWidth: true,
  },
  {
    id: "status-accordion",
    category: DesignCategory.accordion,
    name: "ステータス付きアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/status-accordion.tsx`,
    preview: StatusAccordionExample,
    fullWidth: true,
  },
  {
    id: "numbered-accordion",
    category: DesignCategory.accordion,
    name: "番号付きアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/numbered-accordion.tsx`,
    preview: NumberedAccordionExample,
    fullWidth: true,
  },
  {
    id: "thumbnail-accordion",
    category: DesignCategory.accordion,
    name: "サムネイル付きアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/thumbnail-accordion.tsx`,
    preview: ThumbnailAccordionExample,
    fullWidth: true,
  },
  {
    id: "settings-accordion",
    category: DesignCategory.accordion,
    name: "設定アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/settings-accordion.tsx`,
    preview: SettingsAccordionExample,
    fullWidth: true,
  },
  {
    id: "filter-accordion",
    category: DesignCategory.accordion,
    name: "絞り込みアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/filter-accordion.tsx`,
    preview: FilterAccordionExample,
    fullWidth: true,
  },
  {
    id: "product-accordion",
    category: DesignCategory.accordion,
    name: "商品情報アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/product-accordion.tsx`,
    preview: ProductAccordionExample,
    fullWidth: true,
  },
  {
    id: "documentation-accordion",
    category: DesignCategory.accordion,
    name: "ドキュメントアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/documentation-accordion.tsx`,
    preview: DocumentationAccordionExample,
    fullWidth: true,
  },
  {
    id: "curriculum-accordion",
    category: DesignCategory.accordion,
    name: "カリキュラムアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/curriculum-accordion.tsx`,
    preview: CurriculumAccordionExample,
    fullWidth: true,
  },
  {
    id: "form-accordion",
    category: DesignCategory.accordion,
    name: "フォームアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/form-accordion.tsx`,
    preview: FormAccordionExample,
    fullWidth: true,
  },
  {
    id: "order-accordion",
    category: DesignCategory.accordion,
    name: "注文履歴アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/order-accordion.tsx`,
    preview: OrderAccordionExample,
    fullWidth: true,
  },
  {
    id: "comment-accordion",
    category: DesignCategory.accordion,
    name: "コメントアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/comment-accordion.tsx`,
    preview: CommentAccordionExample,
    fullWidth: true,
  },
  {
    id: "changelog-accordion",
    category: DesignCategory.accordion,
    name: "更新履歴アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/changelog-accordion.tsx`,
    preview: ChangelogAccordionExample,
    fullWidth: true,
  },
  {
    id: "timeline-accordion",
    category: DesignCategory.accordion,
    name: "タイムラインアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/timeline-accordion.tsx`,
    preview: TimelineAccordionExample,
    fullWidth: true,
  },
  {
    id: "horizontal-accordion",
    category: DesignCategory.accordion,
    name: "横方向アコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/horizontal-accordion.tsx`,
    preview: HorizontalAccordionExample,
    fullWidth: true,
  },
  {
    id: "image-accordion",
    category: DesignCategory.accordion,
    name: "画像パネルアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/image-accordion.tsx`,
    preview: ImageAccordionExample,
    fullWidth: true,
  },
  {
    id: "timeline-card-accordion",
    category: DesignCategory.accordion,
    name: "タイムラインカードアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/timeline-card-accordion.tsx`,
    preview: TimelineCardAccordionExample,
    fullWidth: true,
  },
  {
    id: "gradient-accordion",
    category: DesignCategory.accordion,
    name: "グラデーションアコーディオン",
    githubUrl: `${SOURCE_URL}/accordions/gradient-accordion.tsx`,
    preview: GradientAccordionExample,
    fullWidth: true,
  },
];
