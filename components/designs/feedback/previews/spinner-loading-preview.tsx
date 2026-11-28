"use client";
import { useRef } from "react";
import { SpinnerLoading } from "../spinner-loading";
import { useDemoProcess } from "./demo-process";
export function SpinnerLoadingPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useDemoProcess(ref);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div ref={ref} className="space-y-4">
        {demo.status === "complete" ? (
          <p role="status" className="text-sm text-emerald-700">
            読み込みが完了しました。
          </p>
        ) : (
          <SpinnerLoading />
        )}
        <button
          type="button"
          className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
          disabled={demo.status === "running"}
          onClick={demo.start}
        >
          読み込みを試す
        </button>
      </div>
    </div>
  );
}
