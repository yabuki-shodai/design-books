"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import { Check, CircleAlert, Copy } from "lucide-react";

/**
 * コピー機能付き文字
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function CopyFeedback({
  value = "https://example.com/sdiblog",
  className = "",
}: {
  value?: string;
  className?: string;
} = {}) {
  const [status, setStatus] = useState<"idle" | "copying" | "success" | "error">("idle");
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const copy = async () => {
    setStatus("copying");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      if (mounted.current) setStatus("success");
    } catch {
      if (mounted.current) setStatus("error");
    }
  };
  const Icon = status === "success" ? Check : status === "error" ? CircleAlert : Copy;
  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 p-2">
        <code className="min-w-0 flex-1 truncate px-2 text-xs">{value}</code>
        <button
          type="button"
          disabled={status === "copying"}
          onClick={copy}
          className="inline-flex shrink-0 items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-2 text-xs focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <Icon aria-hidden="true" className="size-4" />
          {status === "copying" ? "コピー中" : "コピー"}
        </button>
      </div>
      <p
        role={status === "error" ? "alert" : "status"}
        className={`mt-2 min-h-5 text-xs ${status === "error" ? "text-red-700" : "text-emerald-700"}`}
      >
        {status === "success"
          ? "クリップボードにコピーしました。"
          : status === "error"
            ? "コピーできませんでした。文字列を選択してコピーしてください。"
            : ""}
      </p>
      {status === "error" && (
        <textarea
          aria-label="手動コピー用の文字列"
          readOnly
          value={value}
          className="w-full rounded border p-2 text-sm"
        />
      )}
    </div>
  );
}

function CopyableText({ text, className }: { text: string; className?: string }) {
  return <CopyFeedback value={text} className={className} />;
}

function TextPreviewFrame({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div
      className={`mx-auto w-full min-w-0 ${wide ? "max-w-5xl px-6 py-12 sm:px-10" : "max-w-2xl p-4 sm:p-6"}`}
    >
      <div className="min-w-0 text-slate-900">{children}</div>
    </div>
  );
}

function CopyableTextPreview() {
  return (
    <TextPreviewFrame>
      <CopyableText text="https://example.com/design-notes" />
    </TextPreviewFrame>
  );
}

export { CopyableText };
export { CopyableTextPreview as Example };
