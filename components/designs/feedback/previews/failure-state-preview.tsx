"use client";
import { useRef } from "react";
import { FailureState } from "../failure-state";
import { useDemoProcess } from "./demo-process";
import { SuccessState } from "../success-state";
import { ButtonLoading } from "../button-loading";
export function FailureStatePreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useDemoProcess(ref);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div ref={ref} className="space-y-4">
        {demo.status === "complete" ? (
          <SuccessState
            title="サンプルの再試行が完了しました"
            message="実際の通信は行っていません。"
            action={
              <button
                type="button"
                className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-50"
                onClick={demo.cancel}
              >
                エラー表示に戻る
              </button>
            }
          />
        ) : (
          <FailureState
            action={
              <ButtonLoading loading={demo.status === "running"} onClick={demo.start}>
                再試行
              </ButtonLoading>
            }
          />
        )}
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            disabled={demo.status === "running"}
            checked={demo.fail}
            onChange={(e) => demo.setFail(e.target.checked)}
          />
          再試行も失敗する状態を再現
        </label>
        {demo.status === "error" && (
          <p role="alert" className="text-sm text-red-700">
            再試行に失敗しました。
          </p>
        )}
      </div>
    </div>
  );
}
