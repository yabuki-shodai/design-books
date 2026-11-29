"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * 画像カルーセル
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next, lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

type ImageCarouselItem = {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
};

const imageCarouselItems: ImageCarouselItem[] = [
  {
    id: 1,
    title: "コーポレートサイト案",
    description: "事業紹介と導入事例を中心に構成したトップページ案です。",
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-1.svg",
  },
  {
    id: 2,
    title: "採用ページ案",
    description: "募集要項とカルチャー紹介をまとめた採用ページ案です。",
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-2.svg",
  },
  {
    id: 3,
    title: "サービス紹介案",
    description: "プロダクト紹介と問い合わせ導線を整理した構成です。",
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-3.svg",
  },
];

function carouselIndex(index: number, count: number, loop = true) {
  if (count <= 0) return 0;
  const value = Number.isFinite(index) ? Math.trunc(index) : 0;
  return loop ? ((value % count) + count) % count : Math.max(0, Math.min(count - 1, value));
}

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentItem = imageCarouselItems[currentIndex];
  const goToPrevious = () => {
    setCurrentIndex((current) => carouselIndex(current - 1, imageCarouselItems.length));
  };
  const goToNext = () => {
    setCurrentIndex((current) => carouselIndex(current + 1, imageCarouselItems.length));
  };
  return (
    <div className="w-full space-y-4">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="relative aspect-[5/3] w-full bg-gray-100">
          <Image
            src={currentItem.imageSrc}
            alt={currentItem.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 640px"
            unoptimized
          />
        </div>

        <div className="space-y-2 px-5 py-4">
          <p className="text-xs font-medium text-gray-500">
            {currentIndex + 1} / {imageCarouselItems.length}
          </p>
          <h3 className="text-base font-semibold text-gray-900">{currentItem.title}</h3>
          <p className="text-sm text-gray-600">{currentItem.description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {imageCarouselItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`${item.title}を表示`}
              className={`h-2.5 rounded-full transition ${index === currentIndex ? "w-6 bg-gray-900" : "w-2.5 bg-gray-300"}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToPrevious}
            aria-label="前の画像へ移動"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition hover:bg-gray-50"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="次の画像へ移動"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition hover:bg-gray-50"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
};

export { ImageCarousel };
export { ImageCarousel as Example };
