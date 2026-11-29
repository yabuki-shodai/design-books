"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

/**
 * スライドカルーセル
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react, next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

type SlideItem = {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
};

const slideItems: SlideItem[] = [
  {
    id: 1,
    title: "事業内容を 3 つの軸で整理",
    description: "初回提案で使う会社紹介資料を想定したスライドです。",
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-1.svg",
  },
  {
    id: 2,
    title: "働き方とカルチャーを可視化",
    description: "採用候補者向けに、制度とチーム体制をまとめた構成です。",
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-2.svg",
  },
  {
    id: 3,
    title: "導入効果と支援範囲を明確化",
    description: "提案書の中盤で使う、サービス説明のスライドです。",
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-3.svg",
  },
];

function carouselIndex(index: number, count: number, loop = true) {
  if (count <= 0) return 0;
  const value = Number.isFinite(index) ? Math.trunc(index) : 0;
  return loop ? ((value % count) + count) % count : Math.max(0, Math.min(count - 1, value));
}

const SlideCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentItem = slideItems[currentIndex];
  const goToPrevious = () => {
    setCurrentIndex((current) => carouselIndex(current - 1, slideItems.length));
  };
  const goToNext = () => {
    setCurrentIndex((current) => carouselIndex(current + 1, slideItems.length));
  };
  return (
    <div className="w-full space-y-4">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 py-4 md:px-5">
        <div className="flex items-center gap-3 md:gap-4">
          <button
            type="button"
            onClick={goToPrevious}
            aria-label="前のスライドへ移動"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition hover:bg-gray-50"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2} />
          </button>

          <div className="relative aspect-[16/9] min-h-56 flex-1 overflow-hidden rounded-2xl bg-gray-100">
            <Image
              src={currentItem.imageSrc}
              alt={currentItem.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 720px"
              unoptimized
            />
          </div>

          <button
            type="button"
            onClick={goToNext}
            aria-label="次のスライドへ移動"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition hover:bg-gray-50"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="space-y-2 px-1 pt-4">
          <p className="text-xs text-gray-500">
            {currentIndex + 1} / {slideItems.length}
          </p>
          <h3 className="text-base font-semibold text-gray-900">{currentItem.title}</h3>
          <p className="text-sm text-gray-600">{currentItem.description}</p>
        </div>
      </div>
    </div>
  );
};

export { SlideCarousel };
export { SlideCarousel as Example };
