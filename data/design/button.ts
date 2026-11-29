import { Example as BasicButtonExample } from "@/components/designs/buttons/basic-button";
import { Example as IconButtonExample } from "@/components/designs/buttons/icon-button";
import { Example as ShapeButtonExample } from "@/components/designs/buttons/shape-button";
import { Example as ArticleReactionExample } from "@/components/designs/reactions/article-reaction";
import { Example as EmojiReactionExample } from "@/components/designs/reactions/emoji-reaction";
import { Example as StarRatingReactionExample } from "@/components/designs/reactions/star-rating-reaction";
import { Example as VoteReactionExample } from "@/components/designs/reactions/vote-reaction";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const buttonDesigns: Design[] = [
  {
    id: "basic-button",
    category: DesignCategory.button,
    name: "基本ボタン",
    githubUrl: `${SOURCE_URL}/buttons/basic-button.tsx`,
    preview: BasicButtonExample,
  },
  {
    id: "icon-button",
    category: DesignCategory.button,
    name: "アイコンボタン",
    githubUrl: `${SOURCE_URL}/buttons/icon-button.tsx`,
    preview: IconButtonExample,
  },
  {
    id: "shape-button",
    category: DesignCategory.button,
    name: "形状ボタン",
    githubUrl: `${SOURCE_URL}/buttons/shape-button.tsx`,
    preview: ShapeButtonExample,
  },
  {
    id: "article-reaction",
    category: DesignCategory.button,
    name: "記事リアクション",
    githubUrl: `${SOURCE_URL}/reactions/article-reaction.tsx`,
    preview: ArticleReactionExample,
  },
  {
    id: "emoji-reaction",
    category: DesignCategory.button,
    name: "絵文字リアクション",
    githubUrl: `${SOURCE_URL}/reactions/emoji-reaction.tsx`,
    preview: EmojiReactionExample,
  },
  {
    id: "star-rating-reaction",
    category: DesignCategory.button,
    name: "星評価リアクション",
    githubUrl: `${SOURCE_URL}/reactions/star-rating-reaction.tsx`,
    preview: StarRatingReactionExample,
  },
  {
    id: "vote-reaction",
    category: DesignCategory.button,
    name: "投票リアクション",
    githubUrl: `${SOURCE_URL}/reactions/vote-reaction.tsx`,
    preview: VoteReactionExample,
  },
];
