"use client";

import { useRef } from "react";
import { ActionAlert } from "../action-alert";
import { ButtonLoading } from "../button-loading";
import { useDemoProcess } from "./demo-process";

export function ActionAlertPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const demo = useDemoProcess(ref);
  return (
    <div ref={ref} className="w-full max-w-2xl space-y-4">
      <ActionAlert
        title="メールアドレスの確認"
        message={
          demo.status === "complete"
            ? "サンプルの再送処理が完了しました。実際のメールは送信していません。"
            : "確認メールが届かない場合は再送できます。"
        }
        action={
          <ButtonLoading loading={demo.status === "running"} onClick={demo.start}>
            再送を試す
          </ButtonLoading>
        }
      />
      {demo.status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          再送処理に失敗しました。もう一度お試しください。
        </p>
      )}
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={demo.fail}
          disabled={demo.status === "running"}
          onChange={(e) => demo.setFail(e.target.checked)}
        />
        再送の失敗を再現
      </label>
    </div>
  );
}
