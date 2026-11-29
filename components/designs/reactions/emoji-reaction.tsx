"use client";

import { useState } from "react";

/**
 * 絵文字リアクション
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const reactions = [
  { emoji: "👍", label: "いいね", count: 12 },
  { emoji: "👏", label: "拍手", count: 5 },
  { emoji: "🎉", label: "お祝い", count: 3 },
  { emoji: "❤️", label: "共感", count: 8 },
] as const;

const EmojiReaction = () => {
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null);
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-3">
      {reactions.map((reaction) => {
        const isSelected = selectedReaction === reaction.label;
        return (
          <button
            key={reaction.label}
            type="button"
            onClick={() =>
              setSelectedReaction((current) => (current === reaction.label ? null : reaction.label))
            }
            className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition ${
              isSelected
                ? "border-blue-200 bg-blue-50 text-blue-700"
                : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            <span className="text-base">{reaction.emoji}</span>
            <span>{reaction.count + (isSelected ? 1 : 0)}</span>
          </button>
        );
      })}
    </div>
  );
};

export { EmojiReaction };
export { EmojiReaction as Example };
