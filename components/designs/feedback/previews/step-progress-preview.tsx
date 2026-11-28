"use client";
import { useState } from "react";
import { StepProgress } from "../step-progress";
export function StepProgressPreview() {
  const [current, setCurrent] = useState(1);
  return (
    <div className="w-full max-w-2xl space-y-6">
      <StepProgress
        steps={["受付", "内容の確認", "完了"].map((label, i) => ({
          label,
          status: i < current ? "complete" : i === current ? "current" : "pending",
        }))}
      />
      <button
        type="button"
        onClick={() => setCurrent((current + 1) % 4)}
        className="rounded-lg border border-neutral-300 px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        {current === 3 ? "最初に戻る" : "次のステップへ"}
      </button>
    </div>
  );
}
