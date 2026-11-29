import { Example as ArticleCardGridListExample } from "@/components/designs/lists/article-card-grid-list";
import { Example as BlogArticleListExample } from "@/components/designs/lists/blog-article-list";
import { Example as ChatMessageListExample } from "@/components/designs/lists/chat-message-list";
import { Example as FaqListExample } from "@/components/designs/lists/faq-list";
import { Example as LineChatListExample } from "@/components/designs/lists/line-chat-list";
import { Example as LineMessageListExample } from "@/components/designs/lists/line-message-list";
import { Example as ProductCardGridListExample } from "@/components/designs/lists/product-card-grid-list";
import { Example as ReservationListExample } from "@/components/designs/lists/reservation-list";
import { Example as ApplicationStatusTimelineExample } from "@/components/designs/timelines/application-status-timeline";
import { Example as ArticleHistoryTimelineExample } from "@/components/designs/timelines/article-history-timeline";
import { Example as DeliveryStatusTimelineExample } from "@/components/designs/timelines/delivery-status-timeline";
import { Example as HorizontalTimelineExample } from "@/components/designs/timelines/horizontal-timeline";
import { Example as ProfileCareerTimelineExample } from "@/components/designs/timelines/profile-career-timeline";
import { Example as ReservationFlowTimelineExample } from "@/components/designs/timelines/reservation-flow-timeline";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const listDesigns: Design[] = [
  {
    id: "article-card-grid-list",
    category: DesignCategory.list,
    name: "記事カードグリッドリスト",
    githubUrl: `${SOURCE_URL}/lists/article-card-grid-list.tsx`,
    preview: ArticleCardGridListExample,
  },
  {
    id: "blog-article-list",
    category: DesignCategory.list,
    name: "ブログ記事リスト",
    githubUrl: `${SOURCE_URL}/lists/blog-article-list.tsx`,
    preview: BlogArticleListExample,
  },
  {
    id: "chat-message-list",
    category: DesignCategory.list,
    name: "チャットメッセージリスト",
    githubUrl: `${SOURCE_URL}/lists/chat-message-list.tsx`,
    preview: ChatMessageListExample,
  },
  {
    id: "faq-list",
    category: DesignCategory.list,
    name: "FAQリスト",
    githubUrl: `${SOURCE_URL}/lists/faq-list.tsx`,
    preview: FaqListExample,
  },
  {
    id: "line-chat-list",
    category: DesignCategory.list,
    name: "LINE風チャットリスト",
    githubUrl: `${SOURCE_URL}/lists/line-chat-list.tsx`,
    preview: LineChatListExample,
  },
  {
    id: "line-message-list",
    category: DesignCategory.list,
    name: "LINE風メッセージリスト",
    githubUrl: `${SOURCE_URL}/lists/line-message-list.tsx`,
    preview: LineMessageListExample,
  },
  {
    id: "product-card-grid-list",
    category: DesignCategory.list,
    name: "商品カードグリッドリスト",
    githubUrl: `${SOURCE_URL}/lists/product-card-grid-list.tsx`,
    preview: ProductCardGridListExample,
  },
  {
    id: "reservation-list",
    category: DesignCategory.list,
    name: "予約リスト",
    githubUrl: `${SOURCE_URL}/lists/reservation-list.tsx`,
    preview: ReservationListExample,
  },
  {
    id: "application-status-timeline",
    category: DesignCategory.list,
    name: "申請状況タイムライン",
    githubUrl: `${SOURCE_URL}/timelines/application-status-timeline.tsx`,
    preview: ApplicationStatusTimelineExample,
  },
  {
    id: "article-history-timeline",
    category: DesignCategory.list,
    name: "記事履歴タイムライン",
    githubUrl: `${SOURCE_URL}/timelines/article-history-timeline.tsx`,
    preview: ArticleHistoryTimelineExample,
  },
  {
    id: "delivery-status-timeline",
    category: DesignCategory.list,
    name: "配送状況タイムライン",
    githubUrl: `${SOURCE_URL}/timelines/delivery-status-timeline.tsx`,
    preview: DeliveryStatusTimelineExample,
  },
  {
    id: "horizontal-timeline",
    category: DesignCategory.list,
    name: "横型タイムライン",
    githubUrl: `${SOURCE_URL}/timelines/horizontal-timeline.tsx`,
    preview: HorizontalTimelineExample,
  },
  {
    id: "profile-career-timeline",
    category: DesignCategory.list,
    name: "職歴タイムライン",
    githubUrl: `${SOURCE_URL}/timelines/profile-career-timeline.tsx`,
    preview: ProfileCareerTimelineExample,
  },
  {
    id: "reservation-flow-timeline",
    category: DesignCategory.list,
    name: "予約フロータイムライン",
    githubUrl: `${SOURCE_URL}/timelines/reservation-flow-timeline.tsx`,
    preview: ReservationFlowTimelineExample,
  },
];
