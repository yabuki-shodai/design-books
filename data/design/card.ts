import { Example as ArticleCardExample } from "@/components/designs/cards/article-card";
import { Example as BlogCardExample } from "@/components/designs/cards/blog-card";
import { Example as PricingCardExample } from "@/components/designs/cards/pricing-card";
import { Example as ProductCardExample } from "@/components/designs/cards/product-card";
import { Example as ProfileCardExample } from "@/components/designs/cards/profile-card";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const cardDesigns: Design[] = [
  {
    id: "article-card",
    category: DesignCategory.card,
    name: "記事カード",
    githubUrl: `${SOURCE_URL}/cards/article-card.tsx`,
    preview: ArticleCardExample,
  },
  {
    id: "blog-card",
    category: DesignCategory.card,
    name: "ブログカード",
    githubUrl: `${SOURCE_URL}/cards/blog-card.tsx`,
    preview: BlogCardExample,
  },
  {
    id: "pricing-card",
    category: DesignCategory.card,
    name: "料金プランカード",
    githubUrl: `${SOURCE_URL}/cards/pricing-card.tsx`,
    preview: PricingCardExample,
  },
  {
    id: "product-card",
    category: DesignCategory.card,
    name: "商品カード",
    githubUrl: `${SOURCE_URL}/cards/product-card.tsx`,
    preview: ProductCardExample,
  },
  {
    id: "profile-card",
    category: DesignCategory.card,
    name: "プロフィールカード",
    githubUrl: `${SOURCE_URL}/cards/profile-card.tsx`,
    preview: ProfileCardExample,
  },
];
