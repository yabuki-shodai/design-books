"use client";
import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
export function MaskedText({ text, className = "" }: { text: string; className?: string }) {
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
