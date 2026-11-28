"use client";
import { useRef } from "react";
import { BarLoading } from "../../loadings/bar-loading";
import { useDemoProcess } from "./demo-process";
export function BarLoadingPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useDemoProcess(ref);
  return (
    <div ref={ref} className="w-full max-w-2xl space-y-4">
      {demo.status === "complete" ? <p role="status">読み込みが完了しました。</p> : <BarLoading />}
      <button
        type="button"
        className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
        disabled={demo.status === "running"}
        onClick={demo.start}
      >
        読み込みを試す
      </button>
    </div>
  );
}
