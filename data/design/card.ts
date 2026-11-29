import { DesignCategory } from "@/data/categories";
import * as Cards from "@/components/designs/cards";
import { SOURCE_URL, type Design } from "@/data/design/types";

export const cardDesigns: Design[] = [
  {
    id: "article-card",
    category: DesignCategory.card,
    name: "記事カード",
    githubUrl: `${SOURCE_URL}/cards/article-card.tsx`,
    preview: Cards.ArticleCard,
  },
  {
    id: "blog-card",
    category: DesignCategory.card,
    name: "ブログカード",
    githubUrl: `${SOURCE_URL}/cards/blog-card.tsx`,
    preview: Cards.BlogCard,
  },
  {
    id: "pricing-card",
    category: DesignCategory.card,
    name: "料金プランカード",
    githubUrl: `${SOURCE_URL}/cards/pricing-card.tsx`,
    preview: Cards.PricingCard,
  },
  {
    id: "product-card",
    category: DesignCategory.card,
    name: "商品カード",
    githubUrl: `${SOURCE_URL}/cards/product-card.tsx`,
    preview: Cards.ProductCard,
  },
  {
    id: "profile-card",
    category: DesignCategory.card,
    name: "プロフィールカード",
    githubUrl: `${SOURCE_URL}/cards/profile-card.tsx`,
    preview: Cards.ProfileCard,
  },
];
