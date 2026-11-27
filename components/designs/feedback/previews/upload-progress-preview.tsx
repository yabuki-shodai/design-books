"use client";
import { useRef } from "react";
import { UploadProgress } from "../upload-progress";
import { useDemoProcess } from "./demo-process";
export function UploadProgressPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useDemoProcess(ref);
  return (
    <div ref={ref} className="w-full max-w-2xl space-y-4">
      <UploadProgress
        value={demo.value}
        status={
          demo.status === "complete"
            ? "complete"
            : demo.status === "error"
              ? "error"
              : demo.status === "cancelled"
                ? "cancelled"
                : "uploading"
        }
        action={
          demo.status === "running" ? (
            <button
              type="button"
              onClick={demo.cancel}
              className="rounded text-sm underline focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              キャンセル
            </button>
          ) : undefined
        }
      />
      <button
        type="button"
        onClick={demo.start}
        disabled={demo.status === "running"}
        className="rounded-lg border border-neutral-300 px-4 py-2 text-sm disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        アップロードを試す
      </button>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          disabled={demo.status === "running"}
          checked={demo.fail}
          onChange={(e) => demo.setFail(e.target.checked)}
        />
        アップロード失敗を再現
      </label>
    </div>
  );
}
