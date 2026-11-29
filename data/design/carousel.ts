import { Example as SimpleCarouselExample } from "@/components/designs/carousels/simple-carousel";
import { Example as AutoSlideshowExample } from "@/components/designs/carousels/auto-slideshow";
import { Example as ImageCarouselExample } from "@/components/designs/carousels/image-carousel";
import { Example as SlideCarouselExample } from "@/components/designs/carousels/slide-carousel";
import { Example as TagCarouselExample } from "@/components/designs/carousels/tag-carousel";
import { Example as SingleSlideCarouselExample } from "@/components/designs/carousels/single-slide-carousel";
import { Example as MultiSlideCarouselExample } from "@/components/designs/carousels/multi-slide-carousel";
import { Example as CenteredCarouselExample } from "@/components/designs/carousels/centered-carousel";
import { Example as PeekCarouselExample } from "@/components/designs/carousels/peek-carousel";
import { Example as FullWidthCarouselExample } from "@/components/designs/carousels/full-width-carousel";
import { Example as VerticalCarouselExample } from "@/components/designs/carousels/vertical-carousel";
import { Example as ThumbnailCarouselExample } from "@/components/designs/carousels/thumbnail-carousel";
import { Example as CardCarouselExample } from "@/components/designs/carousels/card-carousel";
import { Example as ArrowCarouselExample } from "@/components/designs/carousels/arrow-carousel";
import { Example as DotCarouselExample } from "@/components/designs/carousels/dot-carousel";
import { Example as ProgressCarouselExample } from "@/components/designs/carousels/progress-carousel";
import { Example as PaginationCarouselExample } from "@/components/designs/carousels/pagination-carousel";
import { Example as AutoplayCarouselExample } from "@/components/designs/carousels/autoplay-carousel";
import { Example as InfiniteCarouselExample } from "@/components/designs/carousels/infinite-carousel";
import { Example as DraggableCarouselExample } from "@/components/designs/carousels/draggable-carousel";
import { Example as ScrollSnapCarouselExample } from "@/components/designs/carousels/scroll-snap-carousel";
import { Example as FadeCarouselExample } from "@/components/designs/carousels/fade-carousel";
import { Example as CoverflowCarouselExample } from "@/components/designs/carousels/coverflow-carousel";
import { Example as Rotate3dCarouselExample } from "@/components/designs/carousels/rotate-3d-carousel";
import { Example as ScaleCarouselExample } from "@/components/designs/carousels/scale-carousel";
import { Example as StackCarouselExample } from "@/components/designs/carousels/stack-carousel";
import { Example as ParallaxCarouselExample } from "@/components/designs/carousels/parallax-carousel";
import { Example as HeroCarouselExample } from "@/components/designs/carousels/hero-carousel";
import { Example as BannerCarouselExample } from "@/components/designs/carousels/banner-carousel";
import { Example as ProductCarouselExample } from "@/components/designs/carousels/product-carousel";
import { Example as ProductGalleryCarouselExample } from "@/components/designs/carousels/product-gallery-carousel";
import { Example as ArticleCarouselExample } from "@/components/designs/carousels/article-carousel";
import { Example as ReviewCarouselExample } from "@/components/designs/carousels/review-carousel";
import { Example as LogoCarouselExample } from "@/components/designs/carousels/logo-carousel";
import { Example as TeamCarouselExample } from "@/components/designs/carousels/team-carousel";
import { Example as PortfolioCarouselExample } from "@/components/designs/carousels/portfolio-carousel";
import { Example as CategoryCarouselExample } from "@/components/designs/carousels/category-carousel";
import { Example as VideoCarouselExample } from "@/components/designs/carousels/video-carousel";
import { Example as OnboardingCarouselExample } from "@/components/designs/carousels/onboarding-carousel";
import { Example as StoryCarouselExample } from "@/components/designs/carousels/story-carousel";
import { Example as RankingCarouselExample } from "@/components/designs/carousels/ranking-carousel";
import { Example as EventCarouselExample } from "@/components/designs/carousels/event-carousel";
import { Example as MarqueeCarouselExample } from "@/components/designs/carousels/marquee-carousel";
import { DesignCategory } from "@/data/categories";

import { SOURCE_URL, type Design } from "@/data/design/types";

export const carouselDesigns: Design[] = [
  {
    id: "simple-carousel",
    category: DesignCategory.carousel,
    name: "シンプルカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/simple-carousel.tsx`,
    preview: SimpleCarouselExample,
    fullWidth: true,
  },
  {
    id: "auto-slideshow",
    category: DesignCategory.carousel,
    name: "自動スライドショー",
    githubUrl: `${SOURCE_URL}/carousels/auto-slideshow.tsx`,
    preview: AutoSlideshowExample,
    fullWidth: true,
  },
  {
    id: "image-carousel",
    category: DesignCategory.carousel,
    name: "画像カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/image-carousel.tsx`,
    preview: ImageCarouselExample,
    fullWidth: true,
  },
  {
    id: "slide-carousel",
    category: DesignCategory.carousel,
    name: "スライドカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/slide-carousel.tsx`,
    preview: SlideCarouselExample,
    fullWidth: true,
  },
  {
    id: "tag-carousel",
    category: DesignCategory.carousel,
    name: "タグカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/tag-carousel.tsx`,
    preview: TagCarouselExample,
    fullWidth: true,
  },
  {
    id: "single-slide-carousel",
    category: DesignCategory.carousel,
    name: "1枚表示カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/single-slide-carousel.tsx`,
    preview: SingleSlideCarouselExample,
    fullWidth: true,
  },
  {
    id: "multi-slide-carousel",
    category: DesignCategory.carousel,
    name: "複数表示カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/multi-slide-carousel.tsx`,
    preview: MultiSlideCarouselExample,
    fullWidth: true,
  },
  {
    id: "centered-carousel",
    category: DesignCategory.carousel,
    name: "中央強調カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/centered-carousel.tsx`,
    preview: CenteredCarouselExample,
    fullWidth: true,
  },
  {
    id: "peek-carousel",
    category: DesignCategory.carousel,
    name: "見切れ型カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/peek-carousel.tsx`,
    preview: PeekCarouselExample,
    fullWidth: true,
  },
  {
    id: "full-width-carousel",
    category: DesignCategory.carousel,
    name: "全幅カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/full-width-carousel.tsx`,
    preview: FullWidthCarouselExample,
    fullWidth: true,
  },
  {
    id: "vertical-carousel",
    category: DesignCategory.carousel,
    name: "縦方向カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/vertical-carousel.tsx`,
    preview: VerticalCarouselExample,
    fullWidth: true,
  },
  {
    id: "thumbnail-carousel",
    category: DesignCategory.carousel,
    name: "サムネイルカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/thumbnail-carousel.tsx`,
    preview: ThumbnailCarouselExample,
    fullWidth: true,
  },
  {
    id: "card-carousel",
    category: DesignCategory.carousel,
    name: "カードカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/card-carousel.tsx`,
    preview: CardCarouselExample,
    fullWidth: true,
  },
  {
    id: "arrow-carousel",
    category: DesignCategory.carousel,
    name: "矢印カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/arrow-carousel.tsx`,
    preview: ArrowCarouselExample,
    fullWidth: true,
  },
  {
    id: "dot-carousel",
    category: DesignCategory.carousel,
    name: "ドットカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/dot-carousel.tsx`,
    preview: DotCarouselExample,
    fullWidth: true,
  },
  {
    id: "progress-carousel",
    category: DesignCategory.carousel,
    name: "プログレスカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/progress-carousel.tsx`,
    preview: ProgressCarouselExample,
    fullWidth: true,
  },
  {
    id: "pagination-carousel",
    category: DesignCategory.carousel,
    name: "ページ番号カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/pagination-carousel.tsx`,
    preview: PaginationCarouselExample,
    fullWidth: true,
  },
  {
    id: "autoplay-carousel",
    category: DesignCategory.carousel,
    name: "自動再生カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/autoplay-carousel.tsx`,
    preview: AutoplayCarouselExample,
    fullWidth: true,
  },
  {
    id: "infinite-carousel",
    category: DesignCategory.carousel,
    name: "無限ループカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/infinite-carousel.tsx`,
    preview: InfiniteCarouselExample,
    fullWidth: true,
  },
  {
    id: "draggable-carousel",
    category: DesignCategory.carousel,
    name: "ドラッグ・スワイプカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/draggable-carousel.tsx`,
    preview: DraggableCarouselExample,
    fullWidth: true,
  },
  {
    id: "scroll-snap-carousel",
    category: DesignCategory.carousel,
    name: "Scroll Snapカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/scroll-snap-carousel.tsx`,
    preview: ScrollSnapCarouselExample,
    fullWidth: true,
  },
  {
    id: "fade-carousel",
    category: DesignCategory.carousel,
    name: "フェードカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/fade-carousel.tsx`,
    preview: FadeCarouselExample,
    fullWidth: true,
  },
  {
    id: "coverflow-carousel",
    category: DesignCategory.carousel,
    name: "カバーフローカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/coverflow-carousel.tsx`,
    preview: CoverflowCarouselExample,
    fullWidth: true,
  },
  {
    id: "rotate-3d-carousel",
    category: DesignCategory.carousel,
    name: "3D回転カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/rotate-3d-carousel.tsx`,
    preview: Rotate3dCarouselExample,
    fullWidth: true,
  },
  {
    id: "scale-carousel",
    category: DesignCategory.carousel,
    name: "拡大・縮小カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/scale-carousel.tsx`,
    preview: ScaleCarouselExample,
    fullWidth: true,
  },
  {
    id: "stack-carousel",
    category: DesignCategory.carousel,
    name: "スタックカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/stack-carousel.tsx`,
    preview: StackCarouselExample,
    fullWidth: true,
  },
  {
    id: "parallax-carousel",
    category: DesignCategory.carousel,
    name: "パララックスカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/parallax-carousel.tsx`,
    preview: ParallaxCarouselExample,
    fullWidth: true,
  },
  {
    id: "hero-carousel",
    category: DesignCategory.carousel,
    name: "ヒーローカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/hero-carousel.tsx`,
    preview: HeroCarouselExample,
    fullWidth: true,
  },
  {
    id: "banner-carousel",
    category: DesignCategory.carousel,
    name: "バナーカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/banner-carousel.tsx`,
    preview: BannerCarouselExample,
    fullWidth: true,
  },
  {
    id: "product-carousel",
    category: DesignCategory.carousel,
    name: "商品一覧カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/product-carousel.tsx`,
    preview: ProductCarouselExample,
    fullWidth: true,
  },
  {
    id: "product-gallery-carousel",
    category: DesignCategory.carousel,
    name: "商品画像ギャラリー",
    githubUrl: `${SOURCE_URL}/carousels/product-gallery-carousel.tsx`,
    preview: ProductGalleryCarouselExample,
    fullWidth: true,
  },
  {
    id: "article-carousel",
    category: DesignCategory.carousel,
    name: "記事・ニュースカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/article-carousel.tsx`,
    preview: ArticleCarouselExample,
    fullWidth: true,
  },
  {
    id: "review-carousel",
    category: DesignCategory.carousel,
    name: "レビューカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/review-carousel.tsx`,
    preview: ReviewCarouselExample,
    fullWidth: true,
  },
  {
    id: "logo-carousel",
    category: DesignCategory.carousel,
    name: "企業ロゴカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/logo-carousel.tsx`,
    preview: LogoCarouselExample,
    fullWidth: true,
  },
  {
    id: "team-carousel",
    category: DesignCategory.carousel,
    name: "メンバー紹介カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/team-carousel.tsx`,
    preview: TeamCarouselExample,
    fullWidth: true,
  },
  {
    id: "portfolio-carousel",
    category: DesignCategory.carousel,
    name: "制作実績カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/portfolio-carousel.tsx`,
    preview: PortfolioCarouselExample,
    fullWidth: true,
  },
  {
    id: "category-carousel",
    category: DesignCategory.carousel,
    name: "カテゴリカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/category-carousel.tsx`,
    preview: CategoryCarouselExample,
    fullWidth: true,
  },
  {
    id: "video-carousel",
    category: DesignCategory.carousel,
    name: "動画カルーセル",
    githubUrl: `${SOURCE_URL}/carousels/video-carousel.tsx`,
    preview: VideoCarouselExample,
    fullWidth: true,
  },
  {
    id: "onboarding-carousel",
    category: DesignCategory.carousel,
    name: "オンボーディングカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/onboarding-carousel.tsx`,
    preview: OnboardingCarouselExample,
    fullWidth: true,
  },
  {
    id: "story-carousel",
    category: DesignCategory.carousel,
    name: "ストーリーカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/story-carousel.tsx`,
    preview: StoryCarouselExample,
    fullWidth: true,
  },
  {
    id: "ranking-carousel",
    category: DesignCategory.carousel,
    name: "ランキングカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/ranking-carousel.tsx`,
    preview: RankingCarouselExample,
    fullWidth: true,
  },
  {
    id: "event-carousel",
    category: DesignCategory.carousel,
    name: "イベントカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/event-carousel.tsx`,
    preview: EventCarouselExample,
    fullWidth: true,
  },
  {
    id: "marquee-carousel",
    category: DesignCategory.carousel,
    name: "マーキーカルーセル",
    githubUrl: `${SOURCE_URL}/carousels/marquee-carousel.tsx`,
    preview: MarqueeCarouselExample,
    fullWidth: true,
  },
];
