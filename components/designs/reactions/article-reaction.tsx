"use client";

import { useState } from "react";
import { Heart, Bookmark, Share2 } from "lucide-react";

/**
 * 記事リアクション
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const buttonClassName =
  "flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition";

const ArticleReaction = ({
  onAction,
}: {
  onAction?: (action: string) => void;
} = {}) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        onClick={() => setLiked((current) => !current)}
        className={`${buttonClassName} ${
          liked
            ? "border-rose-200 bg-rose-50 text-rose-600"
            : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
        }`}
      >
        <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} strokeWidth={2} />
        <span>スキ</span>
      </button>

      <button
        type="button"
        onClick={() => setSaved((current) => !current)}
        className={`${buttonClassName} ${
          saved
            ? "border-amber-200 bg-amber-50 text-amber-600"
            : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
        }`}
      >
        <Bookmark className={`h-4 w-4 ${saved ? "fill-current" : ""}`} strokeWidth={2} />
        <span>{saved ? "保存済み" : "保存"}</span>
      </button>

      <button
        type="button"
        onClick={() => onAction?.("共有")}
        className={`${buttonClassName} border-gray-200 bg-white text-gray-700 hover:bg-gray-50`}
      >
        <Share2 className="h-4 w-4" strokeWidth={2} />
        <span>共有</span>
      </button>
    </div>
  );
};

export { ArticleReaction };
export { ArticleReaction as Example };
