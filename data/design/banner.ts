import * as Banners from "@/components/designs/banners";
import { SOURCE_URL, type Design } from "@/data/design/types";

export const bannerDesigns: Design[] = [
  {
    id: "alert-banner",
    category: "banner",
    name: "アラートバナー",
    githubUrl: `${SOURCE_URL}/banners/alert-banner.tsx`,
    preview: Banners.AlertBanner,
    fullWidth: true,
  },
  {
    id: "app-download-banner",
    category: "banner",
    name: "アプリダウンロードバナー",
    githubUrl: `${SOURCE_URL}/banners/app-download-banner.tsx`,
    preview: Banners.AppDownloadBanner,
    fullWidth: true,
  },
  {
    id: "article-banner",
    category: "banner",
    name: "記事バナー",
    githubUrl: `${SOURCE_URL}/banners/article-banner.tsx`,
    preview: Banners.ArticleBanner,
    fullWidth: true,
  },
  {
    id: "campaign-banner",
    category: "banner",
    name: "キャンペーンバナー",
    githubUrl: `${SOURCE_URL}/banners/campaign-banner.tsx`,
    preview: Banners.CampaignBanner,
    fullWidth: true,
  },
  {
    id: "document-banner",
    category: "banner",
    name: "資料請求バナー",
    githubUrl: `${SOURCE_URL}/banners/document-banner.tsx`,
    preview: Banners.DocumentBanner,
    fullWidth: true,
  },
  {
    id: "event-banner",
    category: "banner",
    name: "イベントバナー",
    githubUrl: `${SOURCE_URL}/banners/event-banner.tsx`,
    preview: Banners.EventBanner,
    fullWidth: true,
  },
  {
    id: "notice-banner",
    category: "banner",
    name: "お知らせバナー",
    githubUrl: `${SOURCE_URL}/banners/notice-banner.tsx`,
    preview: Banners.NoticeBanner,
    fullWidth: true,
  },
];
