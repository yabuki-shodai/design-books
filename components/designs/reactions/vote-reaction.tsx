"use client";

import { useState } from "react";

/**
 * 投票リアクション
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

const voteOptions = ["良かった", "ふつう", "改善してほしい"] as const;

const VoteReaction = () => {
  const [selectedVote, setSelectedVote] = useState<(typeof voteOptions)[number] | null>("良かった");
  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-3">
      {voteOptions.map((option) => {
        const isSelected = selectedVote === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => setSelectedVote(option)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              isSelected
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
};

export { VoteReaction };
export { VoteReaction as Example };
