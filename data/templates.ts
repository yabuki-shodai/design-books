export const TemplateCategory = {
  corporate: "corporate",
  facility: "facility",
  service: "service",
  application: "application",
  other: "other",
} as const;

export type TemplateCategory = (typeof TemplateCategory)[keyof typeof TemplateCategory];

export type PageTemplate = {
  id: string;
  name: string;
  category: TemplateCategory;
  industry: string;
  githubUrl: string;
  thumbnail: string;
};

export const templateCategories: { id: TemplateCategory; name: string }[] = [
  { id: TemplateCategory.corporate, name: "コーポレートサイト" },
  { id: TemplateCategory.facility, name: "店舗・施設サイト" },
  { id: TemplateCategory.service, name: "サービスサイト・LP" },
  { id: TemplateCategory.application, name: "Webアプリケーション" },
  { id: TemplateCategory.other, name: "EC・メディア・その他" },
];

const source = "https://github.com/yabuki-shodai/design-books/blob/main/components/templates";
export const templates = [
  {
    id: "tsumugi-kikaku",
    name: "紬企画",
    industry: "一般企業",
    category: TemplateCategory.corporate,
    githubUrl: `${source}/corporate/tsumugi-kikaku/corporate-template.tsx`,
    thumbnail: "/templates/tsumugi-kikaku/thumbnail.webp",
  },
  {
    id: "komorebi-clinic",
    name: "こもれび内科",
    industry: "クリニック",
    category: TemplateCategory.facility,
    githubUrl: `${source}/clinic/komorebi-clinic/clinic-template.tsx`,
    thumbnail: "/templates/komorebi-clinic/thumbnail.webp",
  },
  {
    id: "men-to-dashi-ito",
    name: "麺とだし いと",
    industry: "飲食店",
    category: TemplateCategory.facility,
    githubUrl: `${source}/restaurant/men-to-dashi-ito/restaurant-template.tsx`,
    thumbnail: "/templates/men-to-dashi-ito/thumbnail.webp",
  },
  {
    id: "tonari-no-soumu",
    name: "となりの総務",
    industry: "一般サービス",
    category: TemplateCategory.service,
    githubUrl: `${source}/service/tonari-no-soumu/service-template.tsx`,
    thumbnail: "/templates/tonari-no-soumu/thumbnail.webp",
  },
  {
    id: "shigoto-daicho",
    name: "しごと台帳",
    industry: "管理画面",
    category: TemplateCategory.application,
    githubUrl: `${source}/admin/shigoto-daicho/admin-template.tsx`,
    thumbnail: "/templates/shigoto-daicho/thumbnail.webp",
  },
] as const satisfies readonly PageTemplate[];

export type PageTemplateId = (typeof templates)[number]["id"];

if (new Set(templates.map((template) => template.id)).size !== templates.length) {
  throw new Error("ページテンプレートのIDが重複しています。");
}
