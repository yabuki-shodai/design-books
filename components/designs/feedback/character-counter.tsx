"use client";

import { useState, useId } from "react";

/**
 * 文字数カウンター
 * React・TypeScript・Tailwind CSS を使用。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function CharacterCounter({
  value = "",
  max = 200,
  id,
  className = "",
}: {
  value?: string;
  max?: number;
  id?: string;
  className?: string;
} = {}) {
  const count = Array.from(value).length;
  const limit = Number.isFinite(max) ? Math.max(1, Math.floor(max)) : 200;
  return (
    <p
      id={id}
      role="status"
      className={`text-right text-xs tabular-nums ${count > limit ? "text-red-700" : "text-neutral-500"} ${className}`}
    >
      {count.toLocaleString()} / {limit.toLocaleString()}文字
      {count > limit && <span className="ml-2">{count - limit}文字超過しています</span>}
    </p>
  );
}

function CharacterCounterPreview() {
  const [value, setValue] = useState("Webサービスのデザインと開発をしています。");
  const id = useId();
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <label className="block text-sm">
        プロフィール
        <textarea
          aria-describedby={id}
          aria-invalid={Array.from(value).length > 80}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={4}
          className="mt-2 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
        />
      </label>
      <CharacterCounter id={id} value={value} max={80} />
    </div>
  );
}

export { CharacterCounter };
export { CharacterCounterPreview as Example };
