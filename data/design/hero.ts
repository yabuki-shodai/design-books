import { Example as SliderHeroExample } from "@/components/designs/heroes/slider-hero";
import { Example as CorporateHeroExample } from "@/components/designs/heroes/corporate-hero";
import { Example as CorporateMessageHeroExample } from "@/components/designs/heroes/corporate-message-hero";
import { Example as ManufacturingHeroExample } from "@/components/designs/heroes/manufacturing-hero";
import { Example as RecruitmentHeroExample } from "@/components/designs/heroes/recruitment-hero";
import { Example as RealEstateHeroExample } from "@/components/designs/heroes/real-estate-hero";
import { Example as HealthcareHeroExample } from "@/components/designs/heroes/healthcare-hero";
import { Example as EducationHeroExample } from "@/components/designs/heroes/education-hero";
import { Example as HotelHeroExample } from "@/components/designs/heroes/hotel-hero";
import { Example as RestaurantHeroExample } from "@/components/designs/heroes/restaurant-hero";
import { Example as ProductLaunchHeroExample } from "@/components/designs/heroes/product-launch-hero";
import { Example as AnnouncementHeroExample } from "@/components/designs/heroes/announcement-hero";
import { DesignCategory } from "@/data/categories";
import * as Heroes from "@/components/designs/heroes";
import { SOURCE_URL, type Design } from "@/data/design/types";
export const heroDesigns: Design[] = [
  {
    id: "slider-hero",
    category: DesignCategory.hero,
    name: "宿だより・写真スライドショー",
    githubUrl: `${SOURCE_URL}/heroes/slider-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/slider-hero.css",
    ],
    preview: SliderHeroExample,
    thumbnail: Heroes.SliderHeroThumbnail,
    fullWidth: true,
  },
  {
    id: "corporate-hero",
    category: DesignCategory.hero,
    name: "街と建築・全面写真",
    githubUrl: `${SOURCE_URL}/heroes/corporate-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/corporate-hero.css",
    ],
    preview: CorporateHeroExample,
    thumbnail: Heroes.CorporateHeroThumbnail,
    fullWidth: true,
  },
  {
    id: "corporate-message-hero",
    category: DesignCategory.hero,
    name: "経営相談・写真とメッセージ",
    githubUrl: `${SOURCE_URL}/heroes/corporate-message-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/corporate-message-hero.css",
    ],
    preview: CorporateMessageHeroExample,
    thumbnail: Heroes.CorporateMessageHeroThumbnail,
    fullWidth: true,
  },
  {
    id: "manufacturing-hero",
    category: DesignCategory.hero,
    name: "金属加工・現場写真",
    githubUrl: `${SOURCE_URL}/heroes/manufacturing-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/manufacturing-hero.css",
    ],
    preview: ManufacturingHeroExample,
    thumbnail: Heroes.ManufacturingHeroThumbnail,
    fullWidth: true,
  },
  {
    id: "recruitment-hero",
    category: DesignCategory.hero,
    name: "採用・人物とブランドカラー",
    githubUrl: `${SOURCE_URL}/heroes/recruitment-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/recruitment-hero.css",
    ],
    preview: RecruitmentHeroExample,
    thumbnail: Heroes.RecruitmentHeroThumbnail,
    fullWidth: true,
  },
  {
    id: "real-estate-hero",
    category: DesignCategory.hero,
    name: "住宅・写真と明朝体",
    githubUrl: `${SOURCE_URL}/heroes/real-estate-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/real-estate-hero.css",
    ],
    preview: RealEstateHeroExample,
    thumbnail: Heroes.RealEstateHeroThumbnail,
    fullWidth: true,
  },
  {
    id: "healthcare-hero",
    category: DesignCategory.hero,
    name: "クリニック・診察写真と予約",
    githubUrl: `${SOURCE_URL}/heroes/healthcare-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/healthcare-hero.css",
    ],
    preview: HealthcareHeroExample,
    thumbnail: Heroes.HealthcareHeroThumbnail,
    fullWidth: true,
  },
  {
    id: "education-hero",
    category: DesignCategory.hero,
    name: "社会人講座・入学相談",
    githubUrl: `${SOURCE_URL}/heroes/education-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/education-hero.css",
    ],
    preview: EducationHeroExample,
    thumbnail: Heroes.EducationHeroThumbnail,
    fullWidth: true,
  },
  {
    id: "hotel-hero",
    category: DesignCategory.hero,
    name: "和の宿・縦書き",
    githubUrl: `${SOURCE_URL}/heroes/hotel-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/hotel-hero.css",
    ],
    preview: HotelHeroExample,
    thumbnail: Heroes.HotelHeroThumbnail,
    fullWidth: true,
  },
  {
    id: "restaurant-hero",
    category: DesignCategory.hero,
    name: "食堂・料理写真",
    githubUrl: `${SOURCE_URL}/heroes/restaurant-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/restaurant-hero.css",
    ],
    preview: RestaurantHeroExample,
    thumbnail: Heroes.RestaurantHeroThumbnail,
    fullWidth: true,
  },
  {
    id: "product-launch-hero",
    category: DesignCategory.hero,
    name: "商品紹介・製品ビジュアル",
    githubUrl: `${SOURCE_URL}/heroes/product-launch-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/product-launch-hero.css",
    ],
    preview: ProductLaunchHeroExample,
    thumbnail: Heroes.ProductLaunchHeroThumbnail,
    fullWidth: true,
  },
  {
    id: "announcement-hero",
    category: DesignCategory.hero,
    name: "観光・季節のお知らせ",
    githubUrl: `${SOURCE_URL}/heroes/announcement-hero.tsx`,
    cssUrls: [
      "https://github.com/yabuki-shodai/design-books/blob/main/components/designs/heroes/announcement-hero.css",
    ],
    preview: AnnouncementHeroExample,
    thumbnail: Heroes.AnnouncementHeroThumbnail,
    fullWidth: true,
  },
];
