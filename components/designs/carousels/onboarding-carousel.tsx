import { StageCarousel } from "./stage-carousel";
import type { CarouselProps, CarouselSlide } from "./carousel-types";
import { CarouselOnboardingSlide } from "./carousel-content";

const defaultSlides: CarouselSlide[] = [
  {
    id: "step-1",
    label: "プロフィールを入力",
    content: (
      <CarouselOnboardingSlide
        step={1}
        title="プロフィールを入力"
        text="お名前とメールアドレスを設定します。"
      />
    ),
  },
  {
    id: "step-2",
    label: "プロジェクトを作成",
    content: (
      <CarouselOnboardingSlide
        step={2}
        title="プロジェクトを作成"
        text="プロジェクト名と担当者を登録します。"
      />
    ),
  },
  {
    id: "step-3",
    label: "準備ができました",
    content: (
      <CarouselOnboardingSlide
        step={3}
        title="準備ができました"
        text="ダッシュボードから作業を始められます。"
      />
    ),
  },
];

export function OnboardingCarousel({
  slides = defaultSlides,
  className = "",
  ...props
}: CarouselProps = {}) {
  return (
    <StageCarousel
      slides={slides}
      effect="scale"
      navigation="progress"
      showDots={false}
      {...props}
      className={` ${className}`}
    />
  );
}
