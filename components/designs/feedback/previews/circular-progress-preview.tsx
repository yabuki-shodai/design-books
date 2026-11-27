"use client";
import { CircularProgress } from "../circular-progress";
import { useState } from "react";
export function CircularProgressPreview() {
  const [value, setValue] = useState(45);
  const [indeterminate, setIndeterminate] = useState(false);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <CircularProgress value={value} indeterminate={indeterminate} />
      <label className="block text-sm">
        進捗
        <input
          aria-label="進捗値"
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="mt-2 w-full accent-neutral-900"
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={indeterminate}
          onChange={(e) => setIndeterminate(e.target.checked)}
        />
        不確定の進捗
      </label>
    </div>
  );
}
