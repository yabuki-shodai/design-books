"use client";
import { WarningAlert } from "../warning-alert";
import { useState } from "react";
export function WarningAlertPreview() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      {visible && <WarningAlert />}
      <button
        type="button"
        className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
        onClick={() => setVisible(!visible)}
      >
        {visible ? "非表示にする" : "もう一度表示"}
      </button>
    </div>
  );
}
