"use client";

import Image from "next/image";

/**
 * 自動スライドショー
 * React・TypeScript・Tailwind CSS を使用。追加の依存: next。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 * サンプル画像・動画はこのGitHubリポジトリの公開URLを使用。必要に応じてpropsで差し替え。
 */

type SlideshowItem = {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
};

const slideshowItems: SlideshowItem[] = [
  {
    id: 1,
    title: "コーポレートサイト案",
    description: "事業紹介ページのファーストビューを想定したダミー画像です。",
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-1.svg",
  },
  {
    id: 2,
    title: "採用ページ案",
    description: "働き方紹介ページのイメージとして使えるダミー画像です。",
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-2.svg",
  },
  {
    id: 3,
    title: "サービス紹介案",
    description: "サービス資料の表紙にも使えるダミー画像です。",
    imageSrc:
      "https://raw.githubusercontent.com/yabuki-shodai/design-books/main/public/carousels/office-3.svg",
  },
];

const loopedItems = [...slideshowItems, ...slideshowItems];

const AutoplaySlideshow = () => {
  return (
    <div className="w-full space-y-4">
      <style>{`
        @keyframes autoplay-slideshow-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(calc(-50% - 0.5rem));
          }
        }

        .autoplay-slideshow-track {
          animation: autoplay-slideshow-scroll 18s linear infinite;
        }

        [inert] .autoplay-slideshow-track { animation-play-state: paused !important; }
        .autoplay-slideshow-track:hover, .autoplay-slideshow-track:focus-within { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .autoplay-slideshow-track { animation: none !important; } }
      `}</style>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white py-4">
        <div className="autoplay-slideshow-track flex w-max gap-4 px-4">
          {loopedItems.map((item, index) => (
            <article
              key={`${item.id}-${index}`}
              className="w-[18rem] shrink-0 overflow-hidden rounded-2xl border border-gray-100 bg-white"
            >
              <div className="relative aspect-[16/9] w-full bg-gray-100">
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="288px"
                  unoptimized
                />
              </div>

              <div className="space-y-2 px-4 py-4">
                <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
                <p className="text-xs leading-5 text-gray-600">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export { AutoplaySlideshow };
export { AutoplaySlideshow as Example };
