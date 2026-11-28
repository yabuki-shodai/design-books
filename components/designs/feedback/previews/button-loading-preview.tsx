"use client";
import { useRef } from "react";
import { ButtonLoading } from "../button-loading";
import { useDemoProcess } from "./demo-process";
export function ButtonLoadingPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useDemoProcess(ref);
  return (
    <div className="relative isolate w-full max-w-2xl space-y-4 p-1">
      <div ref={ref} className="space-y-3">
        <ButtonLoading loading={demo.status === "running"} onClick={demo.start}>
          保存を試す
        </ButtonLoading>
        <p role="status" className="text-sm text-neutral-500">
          {demo.status === "complete" ? "サンプルの保存処理が完了しました。" : ""}
        </p>
      </div>
    </div>
  );
}
