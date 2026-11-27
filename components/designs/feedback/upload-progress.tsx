import { File, CircleCheck, CircleX } from "lucide-react";
import type { ReactNode } from "react";
import { LinearProgress } from "./linear-progress";
export function UploadProgress({
  fileName = "設計資料.pdf",
  value = 45,
  max = 100,
  status = "uploading",
  action,
  className = "",
}: {
  fileName?: string;
  value?: number;
  max?: number;
  status?: "uploading" | "complete" | "cancelled" | "error";
  action?: ReactNode;
  className?: string;
} = {}) {
  const Icon = status === "complete" ? CircleCheck : status === "error" ? CircleX : File;
  return (
    <div className={`w-full rounded-xl border border-neutral-200 p-4 ${className}`}>
      <div className="mb-4 flex items-center gap-3">
        <Icon aria-hidden="true" className="size-5 text-neutral-600" />
        <span className="min-w-0 flex-1 truncate text-sm font-medium">{fileName}</span>
        {action}
      </div>
      <LinearProgress
        value={value}
        max={max}
        label={
          {
            uploading: "アップロード中",
            complete: "アップロード完了",
            cancelled: "キャンセル済み",
            error: "アップロード失敗",
          }[status]
        }
      />
    </div>
  );
}
