import { DesignCategory } from "@/data/categories";
import * as Lists from "@/components/designs/lists";
import * as Timelines from "@/components/designs/timelines";
import { SOURCE_URL, type Design } from "@/data/design/types";

export const listDesigns: Design[] = [
  {
    id: "article-card-grid-list",
    category: DesignCategory.list,
    name: "記事カードグリッドリスト",
    githubUrl: `${SOURCE_URL}/lists/article-card-grid-list.tsx`,
    preview: Lists.ArticleCardGridList,
  },
  {
    id: "blog-article-list",
    category: DesignCategory.list,
    name: "ブログ記事リスト",
    githubUrl: `${SOURCE_URL}/lists/blog-article-list.tsx`,
    preview: Lists.BlogArticleList,
  },
  {
    id: "chat-message-list",
    category: DesignCategory.list,
    name: "チャットメッセージリスト",
    githubUrl: `${SOURCE_URL}/lists/chat-message-list.tsx`,
    preview: Lists.ChatMessageList,
  },
  {
    id: "faq-list",
    category: DesignCategory.list,
    name: "FAQリスト",
    githubUrl: `${SOURCE_URL}/lists/faq-list.tsx`,
    preview: Lists.FaqList,
  },
  {
    id: "line-chat-list",
    category: DesignCategory.list,
    name: "LINE風チャットリスト",
    githubUrl: `${SOURCE_URL}/lists/line-chat-list.tsx`,
    preview: Lists.LineChatList,
  },
  {
    id: "line-message-list",
    category: DesignCategory.list,
    name: "LINE風メッセージリスト",
    githubUrl: `${SOURCE_URL}/lists/line-message-list.tsx`,
    preview: Lists.LineMessageList,
  },
  {
    id: "product-card-grid-list",
    category: DesignCategory.list,
    name: "商品カードグリッドリスト",
    githubUrl: `${SOURCE_URL}/lists/product-card-grid-list.tsx`,
    preview: Lists.ProductCardGridList,
  },
  {
    id: "reservation-list",
    category: DesignCategory.list,
    name: "予約リスト",
    githubUrl: `${SOURCE_URL}/lists/reservation-list.tsx`,
    preview: Lists.ReservationList,
  },
  {
    id: "application-status-timeline",
    category: DesignCategory.list,
    name: "申請状況タイムライン",
    githubUrl: `${SOURCE_URL}/timelines/application-status-timeline.tsx`,
    preview: Timelines.ApplicationStatusTimeline,
  },
  {
    id: "article-history-timeline",
    category: DesignCategory.list,
    name: "記事履歴タイムライン",
    githubUrl: `${SOURCE_URL}/timelines/article-history-timeline.tsx`,
    preview: Timelines.ArticleHistoryTimeline,
  },
  {
    id: "delivery-status-timeline",
    category: DesignCategory.list,
    name: "配送状況タイムライン",
    githubUrl: `${SOURCE_URL}/timelines/delivery-status-timeline.tsx`,
    preview: Timelines.DeliveryStatusTimeline,
  },
  {
    id: "horizontal-timeline",
    category: DesignCategory.list,
    name: "横型タイムライン",
    githubUrl: `${SOURCE_URL}/timelines/horizontal-timeline.tsx`,
    preview: Timelines.HorizontalTimeline,
  },
  {
    id: "profile-career-timeline",
    category: DesignCategory.list,
    name: "職歴タイムライン",
    githubUrl: `${SOURCE_URL}/timelines/profile-career-timeline.tsx`,
    preview: Timelines.ProfileCareerTimeline,
  },
  {
    id: "reservation-flow-timeline",
    category: DesignCategory.list,
    name: "予約フロータイムライン",
    githubUrl: `${SOURCE_URL}/timelines/reservation-flow-timeline.tsx`,
    preview: Timelines.ReservationFlowTimeline,
  },
];
