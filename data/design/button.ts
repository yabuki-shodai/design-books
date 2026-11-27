import * as Buttons from "@/components/designs/buttons";
import * as Reactions from "@/components/designs/reactions";
import { SOURCE_URL, type Design } from "@/data/design/types";

export const buttonDesigns: Design[] = [
  {
    id: "primary-button",
    category: "button",
    name: "シンプルボタン",
    githubUrl: `${SOURCE_URL}/buttions/primary-button/primary-button.tsx`,
    preview: Buttons.PrimaryButton,
  },
  {
    id: "basic-button",
    category: "button",
    name: "基本ボタン",
    githubUrl: `${SOURCE_URL}/buttons/basic-button.tsx`,
    preview: Buttons.BasicButton,
  },
  {
    id: "icon-button",
    category: "button",
    name: "アイコンボタン",
    githubUrl: `${SOURCE_URL}/buttons/icon-button.tsx`,
    preview: Buttons.IconButton,
  },
  {
    id: "shape-button",
    category: "button",
    name: "形状ボタン",
    githubUrl: `${SOURCE_URL}/buttons/shape-button.tsx`,
    preview: Buttons.ShapeButton,
  },
  {
    id: "article-reaction",
    category: "button",
    name: "記事リアクション",
    githubUrl: `${SOURCE_URL}/reactions/article-reaction.tsx`,
    preview: Reactions.ArticleReaction,
  },
  {
    id: "emoji-reaction",
    category: "button",
    name: "絵文字リアクション",
    githubUrl: `${SOURCE_URL}/reactions/emoji-reaction.tsx`,
    preview: Reactions.EmojiReaction,
  },
  {
    id: "star-rating-reaction",
    category: "button",
    name: "星評価リアクション",
    githubUrl: `${SOURCE_URL}/reactions/star-rating-reaction.tsx`,
    preview: Reactions.StarRatingReaction,
  },
  {
    id: "vote-reaction",
    category: "button",
    name: "投票リアクション",
    githubUrl: `${SOURCE_URL}/reactions/vote-reaction.tsx`,
    preview: Reactions.VoteReaction,
  },
];
