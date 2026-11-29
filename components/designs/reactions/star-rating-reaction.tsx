"use client";

import { useState } from "react";

/**
 * 星評価リアクション
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const stars = [1, 2, 3, 4, 5] as const;

const StarRatingReaction = () => {
  const [rating, setRating] = useState(4);
  return (
    <div className="flex w-full flex-col items-center justify-center gap-3">
      <div className="flex items-center gap-2">
        {stars.map((star) => {
          const isActive = star <= rating;
          return (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className={`text-2xl transition ${isActive ? "text-amber-400" : "text-gray-300"}`}
              aria-label={`${star}つ星`}
            >
              ★
            </button>
          );
        })}
      </div>

      <p className="text-sm text-gray-600">現在の評価: {rating} / 5</p>
    </div>
  );
};

export { StarRatingReaction };
export { StarRatingReaction as Example };
