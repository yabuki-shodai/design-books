"use client";

/**
 * タグカルーセル
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const tagItems = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Django",
  "Go",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
  "GraphQL",
];

const loopedTagItems = [...tagItems, ...tagItems];

const TagCarousel = () => {
  return (
    <div className="w-full space-y-4">
      <style>{`
        @keyframes tag-carousel-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(calc(-50% - 0.5rem));
          }
        }

        .tag-carousel-track {
          animation: tag-carousel-scroll 16s linear infinite;
        }

        [inert] .tag-carousel-track { animation-play-state: paused !important; }
        .tag-carousel-track:hover, .tag-carousel-track:focus-within { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .tag-carousel-track { animation: none !important; } }
      `}</style>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white py-5">
        <div className="tag-carousel-track flex w-max gap-3 px-4">
          {loopedTagItems.map((tag, index) => (
            <span
              key={`${tag}-${index}`}
              className="inline-flex h-10 shrink-0 items-center rounded-full border border-gray-200 bg-gray-50 px-4 text-sm font-medium text-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export { TagCarousel };
export { TagCarousel as Example };
