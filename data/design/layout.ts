import { Example as SingleColumnLayoutExample } from "@/components/designs/layouts/single-column-layout";
import { Example as TwoColumnLayoutExample } from "@/components/designs/layouts/two-column-layout";
import { Example as ThreeColumnLayoutExample } from "@/components/designs/layouts/three-column-layout";
import { Example as SidebarLayoutExample } from "@/components/designs/layouts/sidebar-layout";
import { Example as SplitLayoutExample } from "@/components/designs/layouts/split-layout";
import { Example as CenteredLayoutExample } from "@/components/designs/layouts/centered-layout";
import { Example as GridLayoutExample } from "@/components/designs/layouts/grid-layout";
import { Example as BentoGridLayoutExample } from "@/components/designs/layouts/bento-grid-layout";
import { Example as MasonryLayoutExample } from "@/components/designs/layouts/masonry-layout";
import { Example as ContainerLayoutExample } from "@/components/designs/layouts/container-layout";
import { Example as DashboardLayoutExample } from "@/components/designs/layouts/dashboard-layout";
import { Example as AdminLayoutExample } from "@/components/designs/layouts/admin-layout";
import { Example as ArticleLayoutExample } from "@/components/designs/layouts/article-layout";
import { Example as ChatLayoutExample } from "@/components/designs/layouts/chat-layout";
import { Example as SettingsLayoutExample } from "@/components/designs/layouts/settings-layout";
import { Example as ProductLayoutExample } from "@/components/designs/layouts/product-layout";
import { Example as MailLayoutExample } from "@/components/designs/layouts/mail-layout";
import { Example as DocumentationLayoutExample } from "@/components/designs/layouts/documentation-layout";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const layoutDesigns: Design[] = [
  {
    id: "single-column-layout",
    category: DesignCategory.layout,
    name: "1カラムレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/single-column-layout.tsx`,
    preview: SingleColumnLayoutExample,
    fullWidth: true,
  },
  {
    id: "two-column-layout",
    category: DesignCategory.layout,
    name: "2カラムレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/two-column-layout.tsx`,
    preview: TwoColumnLayoutExample,
    fullWidth: true,
  },
  {
    id: "three-column-layout",
    category: DesignCategory.layout,
    name: "3カラムレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/three-column-layout.tsx`,
    preview: ThreeColumnLayoutExample,
    fullWidth: true,
  },
  {
    id: "sidebar-layout",
    category: DesignCategory.layout,
    name: "サイドバー付きレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/sidebar-layout.tsx`,
    preview: SidebarLayoutExample,
    fullWidth: true,
  },
  {
    id: "split-layout",
    category: DesignCategory.layout,
    name: "左右分割レイアウト",
    githubUrl: `${SOURCE_URL}/layouts/split-layout.tsx`,
    preview: SplitLayoutExample,
    fullWidth: true,
  },
  {
    id: "centered-layout",
    category: DesignCategory.layout,
    name: "中央配置レイアウト",
    githubUrl: `${SOURCE_URL}/layouts/centered-layout.tsx`,
    preview: CenteredLayoutExample,
    fullWidth: true,
  },
  {
    id: "grid-layout",
    category: DesignCategory.layout,
    name: "均等グリッドレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/grid-layout.tsx`,
    preview: GridLayoutExample,
    fullWidth: true,
  },
  {
    id: "bento-grid-layout",
    category: DesignCategory.layout,
    name: "ベンタグリッドレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/bento-grid-layout.tsx`,
    preview: BentoGridLayoutExample,
    fullWidth: true,
  },
  {
    id: "masonry-layout",
    category: DesignCategory.layout,
    name: "メイソンリーレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/masonry-layout.tsx`,
    preview: MasonryLayoutExample,
    fullWidth: true,
  },
  {
    id: "container-layout",
    category: DesignCategory.layout,
    name: "コンテナレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/container-layout.tsx`,
    preview: ContainerLayoutExample,
    fullWidth: true,
  },
  {
    id: "dashboard-layout",
    category: DesignCategory.layout,
    name: "ダッシュボードレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/dashboard-layout.tsx`,
    preview: DashboardLayoutExample,
    fullWidth: true,
  },
  {
    id: "admin-layout",
    category: DesignCategory.layout,
    name: "管理画面レイアウト",
    githubUrl: `${SOURCE_URL}/layouts/admin-layout.tsx`,
    preview: AdminLayoutExample,
    fullWidth: true,
  },
  {
    id: "article-layout",
    category: DesignCategory.layout,
    name: "記事ページレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/article-layout.tsx`,
    preview: ArticleLayoutExample,
    fullWidth: true,
  },
  {
    id: "chat-layout",
    category: DesignCategory.layout,
    name: "チャット画面レイアウト",
    githubUrl: `${SOURCE_URL}/layouts/chat-layout.tsx`,
    preview: ChatLayoutExample,
    fullWidth: true,
  },
  {
    id: "settings-layout",
    category: DesignCategory.layout,
    name: "設定画面レイアウト",
    githubUrl: `${SOURCE_URL}/layouts/settings-layout.tsx`,
    preview: SettingsLayoutExample,
    fullWidth: true,
  },
  {
    id: "product-layout",
    category: DesignCategory.layout,
    name: "商品詳細画面レイアウト",
    githubUrl: `${SOURCE_URL}/layouts/product-layout.tsx`,
    preview: ProductLayoutExample,
    fullWidth: true,
  },
  {
    id: "mail-layout",
    category: DesignCategory.layout,
    name: "メールクライアントレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/mail-layout.tsx`,
    preview: MailLayoutExample,
    fullWidth: true,
  },
  {
    id: "documentation-layout",
    category: DesignCategory.layout,
    name: "ドキュメントページレイアウト",
    githubUrl: `${SOURCE_URL}/layouts/documentation-layout.tsx`,
    preview: DocumentationLayoutExample,
    fullWidth: true,
  },
];
