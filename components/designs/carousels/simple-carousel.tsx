"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * シンプルカルーセル
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function carouselIndex(index: number, count: number, loop = true) {
  if (count <= 0) return 0;
  const value = Number.isFinite(index) ? Math.trunc(index) : 0;
  return loop ? ((value % count) + count) % count : Math.max(0, Math.min(count - 1, value));
}

const slides = [
  { id: 1, color: "bg-stone-200" },
  { id: 2, color: "bg-slate-200" },
  { id: 3, color: "bg-lime-100" },
  { id: 4, color: "bg-rose-100" },
];

function SimpleCarousel() {
  const [index, setIndex] = useState(0);
  const move = (direction: number) => {
    setIndex((current) => carouselIndex(current + direction, slides.length));
  };
  return (
    <section aria-label="カルーセル" className="mx-auto w-full max-w-3xl p-4">
      <div className="overflow-hidden rounded-lg">
        <div
          className="flex transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {slides.map(({ id, color }) => (
            <div
              key={id}
              aria-hidden={index !== id - 1}
              className={`
                flex aspect-video w-full shrink-0
                items-center justify-center ${color}
              `}
            >
              <span className="text-4xl font-light text-neutral-600">
                {String(id).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          aria-label="前のスライド"
          onClick={() => move(-1)}
          className="cursor-pointer rounded-md border border-neutral-200 p-2 hover:bg-neutral-100"
        >
          <ChevronLeft size={20} strokeWidth={1.5} />
        </button>

        <div className="flex items-center gap-1">
          {slides.map(({ id }, i) => (
            <button
              key={id}
              type="button"
              aria-label={`スライド${id}`}
              aria-current={index === i ? "true" : undefined}
              onClick={() => setIndex(i)}
              className="cursor-pointer p-2"
            >
              <span
                className={`block size-2 rounded-full ${index === i ? "bg-neutral-900" : "bg-neutral-300"}`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label="次のスライド"
          onClick={() => move(1)}
          className="cursor-pointer rounded-md border border-neutral-200 p-2 hover:bg-neutral-100"
        >
          <ChevronRight size={20} strokeWidth={1.5} />
        </button>
      </div>
    </section>
  );
}

export { SimpleCarousel };
export { SimpleCarousel as Example };
