"use client";
import { CharacterCounter } from "../character-counter";
import { useId, useState } from "react";
export function CharacterCounterPreview() {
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
