"use client";

import { useState, useId, type ReactNode } from "react";
import { EyeOff, Eye } from "lucide-react";

/**
 * 伏せ字テキスト
 * React・TypeScript・Tailwind CSS を使用。追加の依存: lucide-react。
 * 使用例: <Example />。部品・型・サンプルデータはこのファイル内に同梱。
 */

function MaskedText({ text, className = "" }: { text: string; className?: string }) {
  const [shown, setShown] = useState(false);
  const id = useId();
  const Icon = shown ? EyeOff : Eye;
  return (
    <div className={`flex min-w-0 items-center gap-3 ${className}`}>
      <span id={id} className="min-w-0 font-mono text-base [overflow-wrap:anywhere]">
        {shown ? (
          text
        ) : (
          <>
            <span aria-hidden="true" className="tracking-widest">
              •••• •••• ••••
            </span>
            <span className="sr-only">非表示のテキスト</span>
          </>
        )}
      </span>
      <button
        type="button"
        aria-controls={id}
        aria-pressed={shown}
        aria-label={shown ? "文字を隠す" : "文字を表示"}
        onClick={() => setShown(!shown)}
        className="shrink-0 rounded border border-slate-300 p-2 text-slate-700 focus-visible:outline-2 focus-visible:outline-teal-700"
      >
        <Icon aria-hidden="true" size={18} />
      </button>
    </div>
  );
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

function MaskedTextPreview() {
  return (
    <TextPreviewFrame>
      <MaskedText text="DEMO-1234-5678-9012" />
    </TextPreviewFrame>
  );
}

export { MaskedText };
export { MaskedTextPreview as Example };
