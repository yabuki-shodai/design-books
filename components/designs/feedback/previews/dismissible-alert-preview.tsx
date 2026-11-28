"use client";
import { DismissibleAlert } from "../dismissible-alert";
import { useState } from "react";
export function DismissibleAlertPreview() {
  const [key, setKey] = useState(0);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <DismissibleAlert key={key} />
      <button
        type="button"
        className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
        onClick={() => setKey(key + 1)}
      >
        通知を再表示
      </button>
    </div>
  );
}
